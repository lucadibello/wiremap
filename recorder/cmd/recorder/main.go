package main

import (
	"fmt"
	"log"
	"net/http"

	"github.com/lucadibello/Wiremap/recorder/internal/config"
	"github.com/lucadibello/Wiremap/recorder/internal/graph/resolvers"
	"github.com/lucadibello/Wiremap/recorder/internal/logger"
	"github.com/lucadibello/Wiremap/recorder/internal/postgres"
	"github.com/lucadibello/Wiremap/recorder/internal/routes"
	"github.com/lucadibello/Wiremap/recorder/internal/splashscreen"

	"github.com/99designs/gqlgen/graphql/playground"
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

	// Start gRPC server
	go func() {
		// Start gRPC server
		if err := routes.StartGRPCServer(&config, postgreClient.Client, logger); err != nil {
			logger.Fatal(err)
		}
		logger.Println("gRPC server stopped.")
	}()

	// Playground endpoint (only if enabled in config)
	if config.Webserver.GraphqlPlaygroundEnabled {
		logger.Println("WARNING: Playground is enabled. Disable it in production!")
		http.Handle("/", playground.Handler("GraphQL playground", "/query"))
	} else { // Print notice to inform that playground is disabled
		logger.Println("Playground is disabled. Enable it in config if you want to use it.")
	}

	// GraphQL endpoint
	http.Handle("/query", routes.GraphQL(&resolvers.Resolver{
		EntClient: postgreClient.Client,
		Logger:    logger,
		Config:    &config,
	}))

	// Health check endpoint
	http.HandleFunc("/health", routes.Health)

	// Start the server
	address := fmt.Sprintf("%s:%d", config.Webserver.Host, config.Webserver.Port)
	logger.Printf("Server starting at %s", address)
	log.Fatal(http.ListenAndServe(address, nil))
}
