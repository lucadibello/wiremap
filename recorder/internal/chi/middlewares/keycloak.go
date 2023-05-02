package middlewares

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"strings"

	"github.com/lucadibello/Wiremap/recorder/internal/keycloak"
)

func KeycloakAuthenticator(kc *keycloak.Keycloak) func(http.Handler) http.Handler {

	// Create logger for this middleware
	logger := log.New(log.Writer(), "[auth] ", log.LstdFlags)

	// Return the middleware
	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			// Get the token from the request
			token := r.Header.Get("Authorization")

			// Now, remove the Bearer prefix
			token = strings.Replace(token, "Bearer ", "", 1)

			// Check if the token is valid
			if token == "" {
				// Check if the token is valid
				logger.Println("Token is empty")
				http.Error(w, "Unauthorized", http.StatusUnauthorized)
				return
			}
			// Check if token is valid
			session, err := kc.GetSessionFromToken(token)
			if err != nil {
				// Check if the token is valid
				logger.Println(fmt.Errorf("error while checking if token is valid: %w", err))
				http.Error(w, "Unauthorized", http.StatusUnauthorized)
				return
			}

			// Save the session in the context
			ctx := context.WithValue(
				r.Context(),
				keycloak.GetKeycloakSessionKey(),
				session,
			)

			// Call the next handler
			next.ServeHTTP(w, r.WithContext(ctx))
		})
	}
}
