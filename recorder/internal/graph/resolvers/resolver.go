package resolvers

import (
	"log"

	"github.com/lucadibello/Wiremap/recorder/ent"
	"github.com/lucadibello/Wiremap/recorder/internal/config"
)

// This file will not be regenerated automatically.
//
// It serves as dependency injection for your app, add any dependencies you require here.

type Resolver struct {
	EntClient *ent.Client
	Logger    *log.Logger
	Config    *config.Config
}
