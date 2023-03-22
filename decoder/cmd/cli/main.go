package main

import (
	"decoder/internal/config"
	"decoder/internal/elastic"
	graph "decoder/internal/graph/generated"
	resolver "decoder/internal/graph/resolvers"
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

	// Populate index
	/*
		startTime := time.Now()
		fmt.Println("Starting scan...")
		hosts := pcap.DecodePcap("assets/pcap/sample.pcap")
		logger.Printf("Decoded PCAP file in %s. Found %d unique hosts.", time.Since(startTime), len(hosts))

		// Now, we can index the hosts and its packets
		startTime = time.Now()
		for _, host := range hosts {
			logger.Printf("Indexing host '%s'", host.MacAddress)

			// Remove the packet array from the host
			err := elastic.BulkIndexDocuments("packet", converter.ConvertPackets(host.Packets))
			if err != nil {
				logger.Printf("Error while indexing packet %s: %s", host.MacAddress, err)
			}
		}
		logger.Printf("Indexed %d hosts in %s", len(hosts), time.Since(startTime))
	*/

	// Initialize GraphQL resolver with elastic client
	schemaConfig := resolver.NewResolverConfig(elastic, elastic.Logger)

	// Create GraphQL server
	srv := handler.NewDefaultServer(graph.NewExecutableSchema(schemaConfig))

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
