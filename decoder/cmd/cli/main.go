package main

import (
	"decoder/internal/config"
	"decoder/internal/elastic"
	"decoder/internal/graph"
	"decoder/internal/logger"
	"decoder/internal/splashscreen"
	"fmt"
	"net/http"

	"github.com/99designs/gqlgen/graphql/handler"
	"github.com/99designs/gqlgen/graphql/playground"
)

// Define constants
const (
	// ConfigFile is the name of the config file
	ConfigFile = "configs/config.yaml"
)

func main() {
	// Display splash screen
	splashscreen.Display()

	// Try to locate the config file
	config, err := config.GetConfig(ConfigFile)
	if err != nil {
		// Print the error
		panic(err)
	}

	// Create logger
	logger := logger.New(config)
	logger.Println("Starting application...")

	// Create elastic client + elastic basic indices (if they don't exist)
	elastic, err := elastic.GetElasticClient(&config, logger)
	if err != nil {
		logger.Fatal(err)
	}
	err = elastic.CreateIndices()
	if err != nil {
		logger.Fatal(err)
	}

	// Create GraphQL server
	srv := handler.NewDefaultServer(graph.NewExecutableSchema(graph.Config{Resolvers: &graph.Resolver{}}))

	// Enable playground if enabled in config
	if config.Graphql.Playground {
		// Print warning to remember to disable playground in production
		logger.Println("WARNING: Playground is enabled. Disable it in production!")
		http.Handle("/", playground.Handler("GraphQL playground", "/query"))
	} else {
		// Print notice to inform that playground is disabled
		logger.Println("Playground is disabled. Enable it in config if you want to use it.")
	}
	http.Handle("/query", srv)

	// Start server
	logger.Printf("connect to http://localhost:%d/ for GraphQL playground", config.Graphql.Port)
	logger.Fatal(http.ListenAndServe(fmt.Sprintf(":%d", config.Graphql.Port), nil))
}
