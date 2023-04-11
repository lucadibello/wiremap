package resolvers

import (
	"decoder/internal/elastic"
	graph "decoder/internal/graph/generated"
	"log"
)

// This file will not be regenerated automatically.
//
// It serves as dependency injection for your app, add any dependencies you require here.

type Resolver struct {
	ElasticClient *elastic.Elastic
	Logger        *log.Logger
}

func NewResolverConfig(elasticClient *elastic.Elastic, logger *log.Logger) graph.Config {
	return graph.Config{
		Resolvers: &Resolver{
			ElasticClient: elasticClient,
			Logger:        logger,
		},
	}
}
