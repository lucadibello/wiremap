package middlewares

import (
	"decoder/internal/config"
	"fmt"
	"net/http"
	"strings"

	"github.com/julienschmidt/httprouter"
)

func isAllowedOrigin(config *config.Config, origin string) bool {
	// Check if origin is allowed
	for _, allowedOrigin := range config.Webserver.Upload.Cors.Origins {
		if origin == allowedOrigin {
			return true
		}
	}
	return false
}

func Cors(config *config.Config, next httprouter.Handle) httprouter.Handle {
	return func(w http.ResponseWriter, r *http.Request, ps httprouter.Params) {
		// Get origin
		origin := r.Header.Get("Origin")
		// Check if origin is allowed
		if !isAllowedOrigin(config, origin) {
			// Return error
			http.Error(w, "Origin not allowed", http.StatusForbidden)
			return
		}
		// Set CORS headers
		w.Header().Set("Access-Control-Allow-Origin", origin)
		w.Header().Set("Access-Control-Allow-Methods", strings.Join(config.Webserver.Upload.Cors.Methods, ", "))
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		w.Header().Set("Access-Control-Max-Age", fmt.Sprintf("%d", config.Webserver.Upload.Cors.MaxAge))
		// Check if it's a preflight request
		if r.Method == "OPTIONS" {
			// Return empty response
			w.WriteHeader(http.StatusOK)
			return
		}
		// Call the next handler
		next(w, r, ps)
	}
}
