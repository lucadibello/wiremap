package elastic

import (
	"crypto/tls"
	"encoding/json"
	"errors"
	"log"
	"net/http"
	"os"
	"strings"

	"github.com/lucadibello/Wiremap/decoder/internal/config"

	"github.com/elastic/go-elasticsearch/v8"
)

type Elastic struct {
	Client *elasticsearch.Client
	Config *config.Config
	Logger *log.Logger
}

type ElasticClusterInformation struct {
	Name          string
	ClientVersion string
	ServerVersion string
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
		Logger: logger,
	}

	// Ensure that the client is working
	res, err := e.Client.Info()

	// Check if there was an error
	if err != nil || res.IsError() {
		// Return the error
		return nil, errors.New("Error while connecting to elastic. Elastic response: " + res.String())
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

	e.Logger.Printf("Found %d indices mappings from directory %s. Creating indices...", len(indicesMappings), e.Config.Elastic.Indices.IndicesDirectory)

	// Iterate over all indices
	for _, indexMapping := range indicesMappings {
		// Ensure that the file is a regular file + ends with .json
		if indexMapping.Type().IsRegular() && indexMapping.Name()[len(indexMapping.Name())-5:] == ".json" {

			fullPath := e.Config.Elastic.Indices.IndicesDirectory + "/" + indexMapping.Name()

			// Create reader
			reader, err := os.Open(fullPath)
			if err != nil {
				return err
			}
			defer reader.Close()

			indexName := indexMapping.Name()[:len(indexMapping.Name())-5]

			// Check if the index already exists
			res, err := e.Client.Indices.Exists([]string{indexName})

			// Check if response was successful
			if res.StatusCode == 200 && !res.IsError() && err == nil {
				// If the index already exists, skip it
				e.Logger.Printf("Index '%s' already exists. Skipping...", indexName)
				continue
			}

			// Create the index with the name of the file
			res, err = e.Client.Indices.Create(
				indexName,
				e.Client.Indices.Create.WithBody(reader),
			)

			// Check if there was an error creating the index
			if err != nil || res.IsError() {
				return errors.New("error while creating index '" + indexMapping.Name()[:len(indexMapping.Name())-5] + "' from file '" + fullPath + "'. Elastic response: " + res.String())
			} else {
				e.Logger.Printf("Index '%s' created from file '%s'", indexName, fullPath)
			}
		}
	}

	// Return nil
	return nil
}

func (e *Elastic) GetClusterInfo() (*ElasticClusterInformation, error) {
	res, err := e.Client.Info()
	if err != nil {
		return nil, err
	}

	// Deserialize the response into a map.
	var r map[string]interface{}
	if err := json.NewDecoder(res.Body).Decode(&r); err != nil {
		return nil, err
	}

	// Print client and server version numbers.
	return &ElasticClusterInformation{
		Name:          r["name"].(string),
		ClientVersion: elasticsearch.Version,
		ServerVersion: r["version"].(map[string]interface{})["number"].(string),
	}, nil
}
