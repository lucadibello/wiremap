package main

import (
	"fmt"
	"log"
	"net/http"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/lucadibello/Wiremap/recorder/internal/chi/middlewares"
	"github.com/lucadibello/Wiremap/recorder/internal/config"
	"github.com/lucadibello/Wiremap/recorder/internal/graph/resolvers"
	"github.com/lucadibello/Wiremap/recorder/internal/keycloak"
	"github.com/lucadibello/Wiremap/recorder/internal/logger"
	"github.com/lucadibello/Wiremap/recorder/internal/postgres"
	"github.com/lucadibello/Wiremap/recorder/internal/routes"
	"github.com/lucadibello/Wiremap/recorder/internal/splashscreen"
	"github.com/rs/cors"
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

	// Create keycloak client
	logger.Println("Creating Keycloak client...")
	kc, err := keycloak.NewKeycloak(&config)
	if err != nil {
		logger.Fatal(err)
	}
	logger.Println("Successfully created Keycloak client")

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

	// Create CORS middleware
	cors := cors.New(cors.Options{
		AllowedOrigins:   config.Webserver.Cors.Origins,
		AllowedMethods:   config.Webserver.Cors.Methods,
		AllowedHeaders:   []string{"Content-Type", "Authorization"},
		AllowCredentials: true,
		MaxAge:           300,
		// Enable Debugging for testing, consider disabling in production
		Debug: config.Webserver.Cors.Debug,
	})

	// Create chi router
	r := chi.NewRouter()
	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)
	r.Use(middleware.RequestID)
	r.Use(cors.Handler)
	r.Use(middlewares.KeycloakAuthenticator(kc))

	// Playground endpoint (only if enabled in config)
	if config.Webserver.GraphqlPlaygroundEnabled {
		logger.Println("WARNING: Playground is enabled. Disable it in production!")
		r.HandleFunc("/", routes.Playground)
	} else { // Print notice to inform that playground is disabled
		logger.Println("Playground is disabled. Enable it in config if you want to use it.")
	}

	// GraphQL endpoint
	r.Handle("/query", routes.GraphQL(&resolvers.Resolver{
		EntClient: postgreClient.Client,
		Logger:    logger,
		Config:    &config,
	}))

	// Health check endpoint
	r.HandleFunc("/health", routes.Health)

	// Start the server
	address := fmt.Sprintf("%s:%d", config.Webserver.Host, config.Webserver.Port)
	logger.Printf("Server starting at %s", address)
	log.Fatal(http.ListenAndServe(address, r))
}
