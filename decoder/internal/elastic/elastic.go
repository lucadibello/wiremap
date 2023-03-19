package elastic

import (
	"crypto/tls"
	"decoder/internal/config"
	"errors"
	"fmt"
	"log"
	"net/http"
	"os"
	"strings"

	"github.com/elastic/go-elasticsearch/v8"
)

type Elastic struct {
	Client *elasticsearch.Client
	Config *config.Config
	Logger *log.Logger
}

func GetElasticClient(config *config.Config, logger *log.Logger) (*Elastic, error) {
	// Create a new elastic client based on the config file
	elasticConfig := elasticsearch.Config{
		Addresses: config.Elastic.Addresses,
		Username:  config.Elastic.Username,
		Password:  config.Elastic.Password,
	}

	// If the address is HTTPS, set the transport to ignore TLS
	if strings.HasPrefix(config.Elastic.Addresses[0], "https") {
		// Create a new transport
		transport := &http.Transport{
			TLSClientConfig: &tls.Config{InsecureSkipVerify: true},
		}

		// Set the transport
		elasticConfig.Transport = transport
	}

	// Create the client
	client, err := elasticsearch.NewClient(elasticConfig)

	// Check if there was an error
	if err != nil {
		// Return the error
		return nil, err
	}

	// Create elastic struct
	e := Elastic{
		Client: client,
		Config: config,
	}

	// Return the client
	return &e, nil
}

func (e *Elastic) CreateIndices() error {
	// Ensure that the config file has enabled this feature
	if !e.Config.Elastic.Indices.AutoCreate {
		return nil
	}

	// Ensure that the indices directory exists
	indicesDirectory, err := os.Stat(e.Config.Elastic.Indices.IndicesDirectory)

	// If error generated, try to figure out the exact error
	if err != nil {
		if os.IsNotExist(err) {
			// Create the indices directory
			err = os.MkdirAll(e.Config.Elastic.Indices.IndicesDirectory, 0755)

			// Check if there was an error
			if err != nil {
				// Return the error
				return err
			}
		} else if !indicesDirectory.IsDir() {
			// Return an error
			return os.ErrInvalid
		} else {
			// Unknown error
			return err
		}
	}

	// List all JSON files in the indices directory
	indicesMappings, err := os.ReadDir(e.Config.Elastic.Indices.IndicesDirectory)
	if err != nil {
		return err
	}

	// Iterate over all indices
	for _, indexMapping := range indicesMappings {
		// Ensure that the file is a regular file + ends with .json
		if indexMapping.Type().IsRegular() && indexMapping.Name()[len(indexMapping.Name())-5:] == ".json" {
			// Found JSON, creating index
			fmt.Println(indexMapping.Name())

			// Create reader
			reader, err := os.Open(e.Config.Elastic.Indices.IndicesDirectory + "/" + indexMapping.Name())
			if err != nil {
				return err
			}
			defer reader.Close()

			// Create the index with the name of the file
			res, err := e.Client.Indices.Create(
				indexMapping.Name()[:len(indexMapping.Name())-5],
				e.Client.Indices.Create.WithBody(reader),
			)

			// Check if there was an error creating the index
			if err != nil || res.IsError() {
				return errors.New("error while creating index '" + indexMapping.Name()[:len(indexMapping.Name())-5] + "' from file '" + indexMapping.Name() + "'. Elastic response: " + res.String())
			}
		}
	}

	// Return nil
	return nil
}
