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
	Mongo struct {
		Host        string `yaml:"host"`     // Host of the MongoDB instance (e.g. "localhost")
		Port        int    `yaml:"port"`     // Port of the MongoDB instance (e.g. 27017)
		User        string `yaml:"user"`     // Username of the MongoDB instance (e.g. "admin")
		Password    string `yaml:"password"` // Password of the MongoDB instance (e.g. "changeme")
		Database    string `yaml:"database"` // Database of the MongoDB instance (e.g. "decoder")
		Collections struct {
			Queue       string `yaml:"queue"`       // Queue collection for file uploading (e.g. "queue")
			Challenges  string `yaml:"challenges"`  // Challenges collection (e.g. "challenges")
			NetworkMaps string `yaml:"networkMaps"` // Network maps collection (e.g. "networkMaps")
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
		Cors                     struct {
			Origins []string `yaml:"origins"` // Allowed origins (e.g. ["http://localhost:3000"])
			Methods []string `yaml:"methods"` // Allowed methods (e.g. ["GET", "POST"])
			MaxAge  string   `yaml:"maxAge"`  // Maximum age of the request duration (e.g. "10s")
			Debug   bool     `yaml:"debug"`   // Enable debug mode
		}
		Upload struct {
			UploadUrlFormat     string   `yaml:"uploadUrlFormat"`     // Base URL format for file uploading that specifies the challenge token (e.g. "http://localhost:8080/upload/%s")
			MaxUploadSize       int64    `yaml:"maxUploadSize"`       // Maximum upload size in bytes (e.g. 1000000000)
			SupportedExtensions []string `yaml:"supportedExtensions"` // Supported file extensions (e.g. ["zip", "rar", "7z"])
		}
	}
	Scanner struct {
		QueueDirectory string `yaml:"queueDirectory"` // Directory where the queue is stored
	}
	Signer struct {
		Claims struct {
			Issuer string `yaml:"issuer"` // Issuer of the JWT token
		}
		Challenge struct {
			Audience  string `yaml:"audience"`  // Audience of the JWT token
			ExpiresIn string `yaml:"expiresIn"` // Expiration time of the JWT token (e.g. "1h")
		}
		Certificates struct {
			PrivateKeyPath string `yaml:"privateKeyPath"` // Path to the private key
			PublicKeyPath  string `yaml:"publicKeyPath"`  // Path to the public key
		}
	}
	Recorder struct {
		Grpc struct {
			Host    string `yaml:"host"`    // Host of the recorder service
			Port    int    `yaml:"port"`    // Port of the recorder service
			Timeout string `yaml:"timeout"` // Timeout for the gRPC connection (e.g. "10s")
			Tls     struct {
				Enabled    bool   `yaml:"enabled"`    // Enable TLS
				CaFilePath string `yaml:"caFilePath"` // Path to the CA file
			}
		}
	}
	Keycloak struct {
		Url   string `yaml:"url"`   // URL of the Keycloak instance (e.g. "http://localhost:8080")
		Realm string `yaml:"realm"` // Realm of the Keycloak instance (e.g. "master")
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
