package main

import (
	"decoder/internal/config"
	"decoder/internal/elastic"
	"decoder/internal/graph/resolvers"
	"decoder/internal/logger"
	middlewares "decoder/internal/middlwares"
	"decoder/internal/mongo"
	"decoder/internal/routes"
	"decoder/internal/splashscreen"

	"fmt"
	"net/http"

	"github.com/julienschmidt/httprouter"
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

	// Create mongo client + mongo basic database (if it doesn't exist)
	mongoDriver, err := mongo.NewDriver(&config)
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

	// Create httprouter
	router := httprouter.New()

	// Enable playground if enabled in config
	if config.Webserver.GraphqlPlaygroundEnabled {
		// Print warning to remember to disable playground in production
		logger.Println("WARNING: Playground is enabled. Disable it in production!")
		router.GET("/", routes.Playground)
	} else {
		// Print notice to inform that playground is disabled
		logger.Println("Playground is disabled. Enable it in config if you want to use it.")
	}

	// GraphQL endpoint
	router.POST("/query", routes.GraphQL(&resolvers.Resolver{
		ElasticClient: elastic,
		MongoDriver:   mongoDriver,
		Logger:        logger,
		Config:        &config,
	}))

	// Health check endpoint
	router.GET("/health", routes.Health)

	// Configure upload route + register signer URL endpoint for file upload
	routes.ConfigureUploadRoute(&config)
	router.POST("/upload/:token", middlewares.Cors(&config, routes.Upload(mongoDriver, &config, logger)))

	// Start the server
	graphqlAddress := fmt.Sprintf("%s:%d", config.Webserver.Host, config.Webserver.Port)
	logger.Printf("Server starting at %s", graphqlAddress)
	logger.Fatal(http.ListenAndServe(graphqlAddress, router))
}
