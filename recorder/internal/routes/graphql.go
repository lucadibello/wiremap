package routes

import (
	"github.com/99designs/gqlgen/graphql/handler"
	"github.com/lucadibello/Wiremap/recorder/internal/graph/generated"
	"github.com/lucadibello/Wiremap/recorder/internal/graph/resolvers"
)

func GraphQL(resolver *resolvers.Resolver) *handler.Server {
	return handler.NewDefaultServer(generated.NewExecutableSchema(generated.Config{Resolvers: resolver}))
}
