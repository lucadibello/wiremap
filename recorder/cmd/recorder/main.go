package main

import (
	"fmt"
	"log"
	"net/http"
	"recorder/internal/config"
	"recorder/internal/graph/generated"
	"recorder/internal/graph/resolvers"
	"recorder/internal/logger"
	"recorder/internal/postgres"
	"recorder/internal/splashscreen"

	"github.com/99designs/gqlgen/graphql/handler"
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

	// Starting GraphQL server
	srv := handler.NewDefaultServer(generated.NewExecutableSchema(generated.Config{Resolvers: &resolvers.Resolver{
		EntClient: postgreClient.Client,
		Logger:    logger,
		Config:    &config,
	}}))

	if config.Graphql.Playground { // Enable playground if enabled in config
		logger.Println("WARNING: Playground is enabled. Disable it in production!")
		http.Handle("/", playground.Handler("GraphQL playground", "/query"))
	} else { // Print notice to inform that playground is disabled
		logger.Println("Playground is disabled. Enable it in config if you want to use it.")
	}
	http.Handle("/query", srv)

	graphqlAddress := fmt.Sprintf(":%d", config.Graphql.Port)
	logger.Printf("Server starting at %s", graphqlAddress)
	log.Fatal(http.ListenAndServe(fmt.Sprintf(":%d", config.Graphql.Port), nil))

	/*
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
	*/
}
