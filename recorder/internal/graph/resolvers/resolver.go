package graph

import (
	"log"
	"recorder/ent"
	"recorder/internal/config"
	graph "recorder/internal/graph/generated"
)

// This file will not be regenerated automatically.
//
// It serves as dependency injection for your app, add any dependencies you require here.

type Resolver struct {
	EntClient *ent.Client
	Logger    *log.Logger
	Config    *config.Config
}

// Create custom resolver
func NewResolverConfig(entClient *ent.Client, logger *log.Logger, config *config.Config) graph.Config {
	return graph.Config{
		Resolvers: &Resolver{
			EntClient: entClient,
			Logger:    logger,
			Config:    config,
		},
	}
}
