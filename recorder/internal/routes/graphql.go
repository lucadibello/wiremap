package routes

import (
	"github.com/lucadibello/Wiremap/recorder/internal/graph/generated"
	"github.com/lucadibello/Wiremap/recorder/internal/graph/resolvers"

	"github.com/99designs/gqlgen/graphql/handler"
)

func GraphQL(resolver *resolvers.Resolver) *handler.Server {
	return handler.NewDefaultServer(generated.NewExecutableSchema(generated.Config{Resolvers: resolver}))
}
