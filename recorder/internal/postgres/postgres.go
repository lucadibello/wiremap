package postgres

import (
	"context"
	"fmt"
	"log"
	"recorder/internal/config"

	"github.com/jackc/pgx/v5"
)

type Postgres struct {
	client *pgx.Conn
	config *config.Config
	Logger *log.Logger
}

func buildPostgresDSN(config *config.Config) string {
	return fmt.Sprintf("postgres://%s:%s@%s:%d/%s", config.Postgres.Username, config.Postgres.Password, config.Postgres.Host, config.Postgres.Port, config.Postgres.Database)
}

func GetPostgresClient(config *config.Config, logger *log.Logger) (*Postgres, error) {
	// Try to connect to the database using pgx (Postgres driver)
	conn, err := pgx.Connect(context.Background(), buildPostgresDSN(config))

	// Check if there was an error
	if err != nil {
		// Return the error
		return nil, err
	}

	// Close the connection
	defer conn.Close(context.Background())

	// Create postgres struct
	p := Postgres{
		config: config,
		Logger: logger,
		client: conn,
	}

	// Return the postgres struct
	return &p, nil
}
