package resolvers

import (
	"log"

	"github.com/lucadibello/Wiremap/decoder/internal/config"
	"github.com/lucadibello/Wiremap/decoder/internal/elastic"
	"github.com/lucadibello/Wiremap/decoder/internal/graph"
	"github.com/lucadibello/Wiremap/decoder/internal/mongo"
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
