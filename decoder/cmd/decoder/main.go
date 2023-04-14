package main

import (
	"github.com/lucadibello/Wiremap/decoder/internal/config"
	"github.com/lucadibello/Wiremap/decoder/internal/elastic"
	"github.com/lucadibello/Wiremap/decoder/internal/graph"
	"github.com/lucadibello/Wiremap/decoder/internal/graph/resolvers"
	"github.com/lucadibello/Wiremap/decoder/internal/logger"
	"github.com/lucadibello/Wiremap/decoder/internal/mongo"
	"github.com/lucadibello/Wiremap/decoder/internal/routes"
	"github.com/lucadibello/Wiremap/decoder/internal/splashscreen"

	"fmt"
	"net/http"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/rs/cors"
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

	// Create GraphQL driver
	graphQlDriver := graph.NewGraphQLDriver(&config)

	// Create CORS
	cors := cors.New(cors.Options{
		AllowedOrigins:   config.Webserver.Upload.Cors.Origins,
		AllowedMethods:   config.Webserver.Upload.Cors.Methods,
		AllowedHeaders:   []string{"Content-Type", "Authorization"},
		AllowCredentials: true,
		MaxAge:           300,
		// Enable Debugging for testing, consider disabling in production
		Debug: true,
	})

	// Create httprouter
	r := chi.NewRouter()
	r.Use(middleware.Logger)
	r.Use(middleware.RequestID)
	r.Use(middleware.RealIP)
	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)
	r.Use(cors.Handler)

	// Enable playground if enabled in config
	if config.Webserver.GraphqlPlaygroundEnabled {
		// Print warning to remember to disable playground in production
		logger.Println("WARNING: Playground is enabled. Disable it in production!")
		// router.GET("/", routes.Playground)
		r.HandleFunc("/", routes.Playground)
	} else {
		// Print notice to inform that playground is disabled
		logger.Println("Playground is disabled. Enable it in config if you want to use it.")
	}

	// GraphQL endpoint
	r.Handle("/query", routes.GraphQL(&resolvers.Resolver{
		Config:        &config,
		Logger:        logger,
		ElasticClient: elastic,
		MongoDriver:   mongoDriver,
		GraphQLDriver: graphQlDriver,
	}))

	// Health check endpoint
	r.HandleFunc("/health", routes.Health)

	// Configure upload route + register signer URL endpoint for file upload
	routes.ConfigureUploadRoute(&config)
	r.Handle("/upload/{token}", routes.Upload(mongoDriver, &config, logger))

	// Start the server
	address := fmt.Sprintf("%s:%d", config.Webserver.Host, config.Webserver.Port)
	logger.Printf("Server starting at %s", address)
	logger.Fatal(http.ListenAndServe(address, r))
}
