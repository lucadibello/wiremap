package resolvers

import (
	"decoder/internal/config"
	"decoder/internal/elastic"
	"decoder/internal/graph"
	"decoder/internal/mongo"
	"log"
)

// This file will not be regenerated automatically.
//
// It serves as dependency injection for your app, add any dependencies you require here.

type Resolver struct {
	ElasticClient *elastic.Elastic
	MongoDriver   *mongo.MongoDriver
	GraphQLDriver *graph.GraphQLDriver
	Logger        *log.Logger
	Config        *config.Config
}
