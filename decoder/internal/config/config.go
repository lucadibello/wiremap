package config

import (
	"os"

	"gopkg.in/yaml.v3"
)

// Config is the main configuration struct
type Config struct {
	Elastic struct {
		Name      string   `yaml:"name"`      // Name of the Elastic instance (e.g. "Elastic Cloud")
		Addresses []string `yaml:"addresses"` // Addresses of the Elastic instance (e.g. "https://localhost:9200")
		Username  string   `yaml:"username"`  // Username of the Elastic instance (e.g. "elastic")
		Password  string   `yaml:"password"`  // Password of the Elastic instance (e.g. "changeme")
		Indices   struct {
			AutoCreate       bool   `yaml:"autoCreate"`       // Auto create indices
			IndicesDirectory string `yaml:"indicesDirectory"` // Directory where the indices are stored
		}
		Indexer struct {
			ItemsThreshold int `yaml:"itemsThreshold"` // Items threshold (e.g. 1000)
		}
	}
	Logger struct {
		Level       string `yaml:"level"`       // Log level (possible levels: "debug", "info", "warn", "error", "fatal", "panic")
		Prefix      string `yaml:"prefix"`      // Log prefix (e.g. "[Decoder]")
		LogFilePath string `yaml:"logFilePath"` // Log file path (e.g. "logs/decoder.log")
	}
	Webserver struct {
		GraphqlPlaygroundEnabled bool   `yaml:"graphqlPlaygroundEnabled"` // Enable GraphQL playground
		Host                     string `yaml:"host"`                     // Host to listen on
		Port                     int    `yaml:"port"`                     // Port to listen on
	}
	Scanner struct {
		QueueDirectory string `yaml:"queueDirectory"` // Directory where the queue is stored
	}
}

// DecodeConfig decodes the configuration file
func GetConfig(configFilePath string) (Config, error) {
	// Create a new config struct
	config := Config{}

	// Read configuration file
	data, err := os.ReadFile(configFilePath)

	// Check if there was an error
	if err != nil {
		// Return the error
		return config, err
	}

	// Unmarshal the data
	err = yaml.Unmarshal(data, &config)

	// Check if there was an error
	if err != nil {
		// Return the error
		return config, err
	}

	// Return the config struct
	return config, nil
}
