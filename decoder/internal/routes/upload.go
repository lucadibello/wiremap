package routes

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/lucadibello/Wiremap/decoder/internal/config"
	"github.com/lucadibello/Wiremap/decoder/internal/keycloak"
	"github.com/lucadibello/Wiremap/decoder/internal/mongo"
	"github.com/lucadibello/Wiremap/decoder/internal/multipart"
	"github.com/lucadibello/Wiremap/decoder/internal/signer"

	"github.com/go-chi/chi/v5"
	"go.mongodb.org/mongo-driver/bson/primitive"
)

type validationResponse struct {
	Valid  bool     `json:"valid"`
	Errors []string `json:"errors"`
}

type jsonResponse struct {
	Success bool        `json:"success"`
	Data    interface{} `json:"data"`
	Errors  []string    `json:"errors"`
}

func stringInSlice(a string, list []string) bool {
	for _, b := range list {
		if b == a {
			return true
		}
	}
	return false
}

func sendJSONResponse(w http.ResponseWriter, status int, errors []string, response interface{}) {
	// Create a JSON response
	jsonBody := jsonResponse{
		Success: status == http.StatusOK,
		Data:    response,
		Errors:  []string{},
	}

	// Push error to errors array if it's not empty
	if len(errors) > 0 {
		jsonBody.Errors = append(jsonBody.Errors, errors...)
	}

	// Set the content type
	w.Header().Set("Content-Type", "application/json")
	// Set the status code
	w.WriteHeader(status)
	// Encode the response to JSON
	json.NewEncoder(w).Encode(jsonBody)
}

func validateUploadRequest(r *http.Request, config *config.Config) validationResponse {
	// Create empty validation response
	response := validationResponse{
		Valid:  true,
		Errors: []string{},
	}

	// Ensure that the request is a POST request
	if r.Method != "POST" {
		response.Valid = false
		response.Errors = append(response.Errors, "Invalid request method")
	}

	// Ensure that the is a multipart form
	if !strings.HasPrefix(r.Header.Get("Content-Type"), "multipart/form-data") {
		response.Valid = false
		response.Errors = append(response.Errors, "Invalid content type")
	}

	// Validate the file
	_, header, err := r.FormFile("file")
	if err != nil {
		response.Valid = false
		response.Errors = append(response.Errors, "Invalid file")
	} else {
		// Ensure that the file extension is valid
		extension := strings.TrimPrefix(filepath.Ext(header.Filename), ".")
		if !stringInSlice(extension, config.Webserver.Upload.SupportedExtensions) {
			response.Valid = false
			response.Errors = append(response.Errors, fmt.Sprintf("Invalid file extension. Allowed extensions are %s", strings.Join(config.Webserver.Upload.SupportedExtensions, ", ")))
		}

		// Validate file size
		if header.Size > config.Webserver.Upload.MaxUploadSize {
			response.Valid = false
			response.Errors = append(response.Errors, fmt.Sprintf("File too large. Max file size is %d bytes", config.Webserver.Upload.MaxUploadSize))
		}
	}

	// Return the validation response
	return response
}

func ConfigureUploadRoute(config *config.Config) {
	// Create default directory for upload queues if it doesn't exist
	if _, err := os.Stat(config.Scanner.QueueDirectory); os.IsNotExist(err) {
		os.Mkdir(config.Scanner.QueueDirectory, 0755)
	}
}

func Upload(mongoDriver *mongo.MongoDriver, config *config.Config, logger *log.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		// Load user context from request
		sessionKc := keycloak.GetSessionFromContext(r.Context())
		if sessionKc == nil {
			// User is not authenticated
			logger.Println("[UPLOAD] Missing user session in request context")
			w.WriteHeader(http.StatusUnauthorized)
			return
		}

		// Log the response writer headers
		logger.Println("[UPLOAD] Response writer headers", w.Header())

		// Read the token from the URL
		token := chi.URLParam(r, "token")
		if token == "" {
			// Invalid token
			logger.Println("[UPLOAD] User attempted to upload file with an empty")
			w.WriteHeader(http.StatusUnauthorized)
			return
		}

		// First of all, we need to validate the token to be able to upload
		status, err := signer.VerifyChallengeToken(config, token)
		if err != nil {
			// Unexpected error
			logger.Println("[UPLOAD] Unexpected error while verifying challenge token", err)
			w.WriteHeader(http.StatusInternalServerError)
			return
		} else if !status {
			// Invalid token
			logger.Println("[UPLOAD] User attempted to upload file with an invalid token")
			w.WriteHeader(http.StatusUnauthorized)
			return
		}

		// Validate the request
		validationResponse := validateUploadRequest(r, config)

		// Check if the request is valid
		if !validationResponse.Valid {
			// Return the errors
			logger.Println("[UPLOAD] Upload request failed validation", validationResponse.Errors)
			sendJSONResponse(w, http.StatusBadRequest, validationResponse.Errors, nil)
			return
		}

		// Look for challenge token in database
		// If it exists, delete it and continue
		// If it doesn't exist, return 401
		status, err = mongoDriver.VerifyChallengeToken(token, sessionKc.UserId)
		if err != nil {
			// Unexpected error
			logger.Println("[UPLOAD] Unexpected error while verifying challenge token", err)
			w.WriteHeader(http.StatusInternalServerError)
			return
		} else if !status {
			// Invalid token (not found in the challenge tokens collection)
			logger.Println("[UPLOAD] User attempted to upload file with a unregistred token")
			w.WriteHeader(http.StatusUnauthorized)
			return
		}

		// Read the file from the request
		file, header, _ := r.FormFile("file")
		logger.Printf("[UPLOAD] Now handling '%s', %v bytes, Type: %s \n", header.Filename, header.Size, header.Header.Get("Content-Type"))
		tempFile, err := multipart.ExtractFile(file, config.Scanner.QueueDirectory, "pcap-upload-*", header, func(f float32) {
			// Log upload progress
			logger.Printf("[UPLOAD] %3.1f%% Building file locally...\n", f*100)
		})
		if err != nil {
			// Unexpected error
			logger.Println("[UPLOAD] Unexpected error while extracting file", err)
			w.WriteHeader(http.StatusInternalServerError)
			return
		}

		// Log file upload success + print temp file name
		logger.Printf("[UPLOAD] File uploaded successfully, temp file name: %s\n", tempFile.Name())

		// Now, register file in mongo db and return the file ID to the user
		queued, err := mongoDriver.RegisterUploadedFile(filepath.Base(tempFile.Name()), header)
		if err != nil {
			// Unexpected error
			logger.Println("[UPLOAD] Unexpected error while registering file in database", err)
			w.WriteHeader(http.StatusInternalServerError)
			return
		}

		// Log file registration success
		fileId := queued.InsertedID.(primitive.ObjectID).Hex()
		logger.Printf("[UPLOAD] File added successfully to the scan queue. File ID: %s\n", fileId)

		// Now, send the response to the user with the file ID
		sendJSONResponse(w, http.StatusOK, make([]string, 0), map[string]string{
			"file_id": fileId,
		})
	}
}
