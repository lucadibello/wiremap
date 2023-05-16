package postgres

import (
	"context"
	"fmt"
	"log"

	"github.com/lucadibello/Wiremap/recorder/ent"
	"github.com/lucadibello/Wiremap/recorder/ent/migrate"
	"github.com/lucadibello/Wiremap/recorder/internal/config"

	_ "github.com/lib/pq"
)

type Postgres struct {
	config *config.Config
	logger *log.Logger
	Client *ent.Client
}

func buildPostgresConnectionString(config *config.Config) string {
	// Build the connection string
	return fmt.Sprintf("host=%s port=%d user=%s password=%s dbname=%s sslmode=disable",
		config.Postgres.Host,
		config.Postgres.Port,
		config.Postgres.Username,
		config.Postgres.Password,
		config.Postgres.Database,
	)
}

func GetPostgresClient(config *config.Config, logger *log.Logger) (*Postgres, error) {
	// Try to connect to the database using pgx (Postgres driver)
	client, err := ent.Open("postgres", buildPostgresConnectionString(config))
	if err != nil {
		return nil, err
	}

	// Run the auto migration tool.
	if err := client.Schema.Create(context.Background(), migrate.WithGlobalUniqueID(true)); err != nil {
		return nil, err
	}

	return &Postgres{
		config: config,
		logger: logger,
		Client: client,
	}, nil
}

func (p *Postgres) Close() {
	p.Client.Close()
}
