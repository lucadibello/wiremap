package routes

import (
	"net/http"

	"github.com/lucadibello/Wiremap/decoder/internal/graph/generated"
	"github.com/lucadibello/Wiremap/decoder/internal/graph/resolvers"

	"github.com/99designs/gqlgen/graphql/handler"
	"github.com/99designs/gqlgen/graphql/handler/transport"
	"github.com/gorilla/websocket"
)

func GraphQL(resolver *resolvers.Resolver) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		// Create a new handler
		srv := handler.NewDefaultServer(generated.NewExecutableSchema(generated.Config{Resolvers: resolver}))
		srv.AddTransport(&transport.Websocket{
			Upgrader: websocket.Upgrader{
				CheckOrigin: func(r *http.Request) bool {
					// check if the origin is allowed
					for _, origin := range resolver.Config.Webserver.Upload.Cors.Origins {
						if r.Header.Get("Origin") == origin {
							return true
						}
					}
					return false
				},
				ReadBufferSize:  1024,
				WriteBufferSize: 1024,
			},
		})
		// Serve the handler
		srv.ServeHTTP(w, r)
	}
}
