package routes

import (
	"net/http"

	"github.com/99designs/gqlgen/graphql/playground"
)

func Playground(w http.ResponseWriter, r *http.Request) {
	playground.Handler("GraphQL playground", "/query").ServeHTTP(w, r)
}
