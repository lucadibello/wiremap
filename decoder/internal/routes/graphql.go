package routes

import (
	"decoder/internal/graph/generated"
	"decoder/internal/graph/resolvers"
	"net/http"

	"github.com/99designs/gqlgen/graphql/handler"
	"github.com/julienschmidt/httprouter"
)

func GraphQL(resolver *resolvers.Resolver) httprouter.Handle {
	return func(w http.ResponseWriter, r *http.Request, p httprouter.Params) {
		// Create a new handler
		handler.
			NewDefaultServer(generated.NewExecutableSchema(generated.Config{Resolvers: resolver})).
			ServeHTTP(w, r)
	}
}
