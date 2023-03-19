package elastic

import (
	"decoder/internal/config"
	"fmt"
	"os"

	"github.com/elastic/go-elasticsearch/v8"
)

type Elastic struct {
	Client *elasticsearch.Client
	Config *config.Config
}

func GetElasticClient(config *config.Config) (*Elastic, error) {
	// Create a new elastic client based on the config file
	elasticConfig := elasticsearch.Config{
		Addresses: config.Elastic.Addresses,
		Username:  config.Elastic.Username,
		Password:  config.Elastic.Password,
	}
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
		fmt.Println(indexMapping.Type())

		// Check if the file is a JSON file
		if indexMapping.Type().IsRegular() && indexMapping.Type().String() == "JSON" {
			fmt.Println(indexMapping.Name())
			// Create the index using the elastic client + the JSON file mapping
			// _, err = client.Indices.Create(indexMapping.Name(), )
		} else {
			// Skip this file
			continue
		}
	}

	// Return nil
	return nil
}
