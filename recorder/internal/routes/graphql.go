package routes

import (
	"net/http"

	"github.com/99designs/gqlgen/graphql/handler"
	"github.com/99designs/gqlgen/graphql/handler/transport"
	"github.com/gorilla/websocket"
	"github.com/lucadibello/Wiremap/recorder/internal/graph/generated"
	"github.com/lucadibello/Wiremap/recorder/internal/graph/resolvers"
)

func GraphQL(resolver *resolvers.Resolver) *handler.Server {
	srv := handler.NewDefaultServer(generated.NewExecutableSchema(generated.Config{Resolvers: resolver}))
	srv.AddTransport(&transport.Websocket{
		Upgrader: websocket.Upgrader{
			CheckOrigin: func(r *http.Request) bool {
				// check if the origin is allowed
				for _, origin := range resolver.Config.Webserver.Cors.Origins {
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
	return srv
}
