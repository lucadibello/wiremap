package resolvers

import (
	"decoder/internal/config"
	"decoder/internal/elastic"
	"log"
)

// This file will not be regenerated automatically.
//
// It serves as dependency injection for your app, add any dependencies you require here.

type Resolver struct {
	ElasticClient *elastic.Elastic
	Logger        *log.Logger
	Config        *config.Config
}
