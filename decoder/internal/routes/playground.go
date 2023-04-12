package routes

import (
	"net/http"

	"github.com/99designs/gqlgen/graphql/playground"
	"github.com/julienschmidt/httprouter"
)

func Playground(w http.ResponseWriter, r *http.Request, p httprouter.Params) {
	playground.Handler("GraphQL playground", "/query").ServeHTTP(w, r)
}
