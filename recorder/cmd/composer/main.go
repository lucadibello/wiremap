package main

import (
	"fmt"
	"os"

	"gopkg.in/yaml.v3"
)

const (
	GqlGenConfigFile = "gqlgen.yml"
)

type GqlGenConfig struct {
	Schema []string `yaml:"schema"`
}

func getConfig() (GqlGenConfig, error) {
	// Empty struct
	config := GqlGenConfig{}

	// Read configuration file
	data, err := os.ReadFile(GqlGenConfigFile)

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

func mergeSchemas(masterSchema string, schema string) error {
	// Open the master schema file
	masterSchemaFile, err := os.OpenFile(masterSchema, os.O_APPEND|os.O_WRONLY, 0644)
	if err != nil {
		return err
	}
	defer masterSchemaFile.Close()

	// Read the schema file
	schemaData, err := os.ReadFile(schema)

	// Check if there was an error
	if err != nil {
		return err
	}

	// Write the schema data to the master schema file
	_, err = masterSchemaFile.Write(schemaData)

	// Check if there was an error
	if err != nil {
		return err
	}

	// Return nil
	return nil
}

func main() {
	// Get the config
	config, err := getConfig()

	// Check if there was an error
	if err != nil {
		// Panic
		panic(err)
	}

	// Get the master schema (last one)
	masterSchema := config.Schema[len(config.Schema)-1]

	// Print the master schema
	println(masterSchema)

	// For each schema, merge it with the master schema
	for _, schema := range config.Schema {
		// Check if the schema is the master schema
		if schema == masterSchema {
			// Skip
			continue
		}

		// Merge the schema with the master schema
		err := mergeSchemas(masterSchema, schema)
		if err != nil {
			// Panic
			panic(err)
		}
		// Print the schema
		fmt.Println("Merged schema '", schema+"' into '"+masterSchema+"'")
	}
}
