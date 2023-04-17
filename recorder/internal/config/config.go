package config

import (
	"os"

	"gopkg.in/yaml.v3"
)

// Config is the main configuration struct
type Config struct {
	Postgres struct {
		Host     string `yaml:"host"`     // Host of the Postgres instance (e.g. "localhost")
		Port     int    `yaml:"port"`     // Port of the Postgres instance (e.g. 5432)
		Username string `yaml:"username"` // Username of the Postgres instance (e.g. "postgres")
		Password string `yaml:"password"` // Password of the Postgres instance (e.g. "changeme")
		Database string `yaml:"database"` // Database of the Postgres instance (e.g. "postgres")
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
	Grpc struct {
		Host string `yaml:"host"` // Host to listen on
		Port int    `yaml:"port"` // Port to listen on
		Tls  struct {
			Enabled      bool   `yaml:"enabled"`      // Enable TLS
			CertFilePath string `yaml:"certFilePath"` // Path to the TLS certificate file
			KeyFilePath  string `yaml:"keyFilePath"`  // Path to the TLS key file
		}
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
