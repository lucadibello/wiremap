package main

import (
	"recorder/internal/config"
	"recorder/internal/logger"
	"recorder/internal/postgres"
	"recorder/internal/splashscreen"
)

// Define config file path
const (
	ConfigFile = "configs/config.yaml"
)

func main() {
	// Display splash screen
	splashscreen.Display()

	// try to locate the config file
	config, err := config.GetConfig(ConfigFile)
	if err != nil {
		// print the error
		panic(err)
	}

	// create logger
	logger := logger.New(config)
	logger.Println("Starting application...")

	// create postgres client + create postgres tables (if they don't exist)
	_, err = postgres.GetPostgresClient(&config, logger)

	if err != nil {
		logger.Fatal(err)
	}
}
