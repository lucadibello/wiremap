package main

import (
	"context"
	"recorder/ent"
	"recorder/internal/config"
	"recorder/internal/logger"
	"recorder/internal/postgres"
	"recorder/internal/postgres/extensions"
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
	postgreClient, err := postgres.GetPostgresClient(&config, logger)
	if err != nil {
		logger.Fatal(err)
	}
	defer postgreClient.Close() // close the connection when the program exits

	// Create a new host in the database (just for testing)
	err = extensions.CreateHost(context.Background(), postgreClient.Client, &ent.Host{
		ID:          10,
		Ipv4:        "192.168.0.10",
		MAC:         "00:00:00:00:00:00",
		PacketsSent: 100,
	})

	if err != nil {
		logger.Fatal(err)
	} else {
		logger.Println("Successfully created a new host in the database")
	}
}
