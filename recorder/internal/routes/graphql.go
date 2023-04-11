package routes

import (
	"recorder/internal/graph/generated"
	"recorder/internal/graph/resolvers"

	"github.com/99designs/gqlgen/graphql/handler"
)

func GraphQL(resolver *resolvers.Resolver) *handler.Server {
	return handler.NewDefaultServer(generated.NewExecutableSchema(generated.Config{Resolvers: resolver}))
}
