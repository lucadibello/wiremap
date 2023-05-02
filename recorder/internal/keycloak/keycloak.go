package keycloak

import (
	"context"
	"encoding/json"
	"fmt"
	"io/ioutil"
	"net/http"

	"github.com/MicahParks/keyfunc/v2"
	"github.com/golang-jwt/jwt/v5"
	"github.com/lucadibello/Wiremap/recorder/internal/config"
)

type Keycloak struct {
	url   string
	realm string
	jwks  *keyfunc.JWKS
}

type KeycloakSession struct {
	Email     string `json:"email"`
	FirstName string `json:"given_name"`
	LastName  string `json:"family_name"`
	Username  string `json:"preferred_username"`
	UserId    string `json:"sub"`
}

// Context key type
type key string

const (
	// OpenID Connect configuration
	openIDConnectConfiguration string = "/realms/%s/.well-known/openid-configuration"
	// define "session" context key
	contextKey key = "session"
)

func NewKeycloak(config *config.Config) (*Keycloak, error) {
	kc := &Keycloak{
		url:   config.Keycloak.Url,
		realm: config.Keycloak.Realm,
	}

	// Fetch the jwks_uri
	certsUrl := kc.getOpenIDConnectCertificateConfigurationURL()
	jwks, err := keyfunc.Get(certsUrl, keyfunc.Options{})
	if err != nil {
		return nil, fmt.Errorf("error while fetching the jwks configuration from Keycloak: %w", err)
	}

	// Store the jwks
	kc.jwks = jwks

	// Return the keycloak client
	return kc, nil
}

func (k *Keycloak) getOpenIDConnectConfigurationURL() string {
	// Build the URL
	configUrl := k.url + fmt.Sprintf(openIDConnectConfiguration, k.realm)

	// Get request to fetch the configuration
	return configUrl
}

func (k *Keycloak) getOpenIDConnectCertificateConfigurationURL() string {
	// Get the OpenID Connect configuration URL
	configUrl := k.getOpenIDConnectConfigurationURL()

	// Make a get request to the URL
	resp, err := http.Get(configUrl)
	if err != nil {
		panic(err)
	}

	// Now, read the response body and print it to stdout
	body, err := ioutil.ReadAll(resp.Body)
	if err != nil {
		panic(err)
	}

	// Now, convert body to a map of string -> interface
	var bodyMap map[string]interface{}
	err = json.Unmarshal(body, &bodyMap)
	if err != nil {
		panic(err)
	}

	// Get the URL of the certificates
	certsUrl := bodyMap["jwks_uri"].(string)

	// Get request to fetch the configuration
	return certsUrl
}

func (k *Keycloak) GetSessionFromToken(accessToken string) (*KeycloakSession, error) {
	// Try to parse the JWT token from the request
	token, err := jwt.Parse(accessToken, k.jwks.Keyfunc)
	if err != nil {
		return nil, err
	}
	claims := token.Claims.(jwt.MapClaims)

	// Look for all the needed claims
	if claims["email"] == nil {
		return nil, fmt.Errorf("email claim not found")
	}
	if claims["given_name"] == nil {
		return nil, fmt.Errorf("given_name claim not found")
	}
	if claims["family_name"] == nil {
		return nil, fmt.Errorf("family_name claim not found")
	}
	if claims["preferred_username"] == nil {
		return nil, fmt.Errorf("preferred_username claim not found")
	}
	if claims["sub"] == nil {
		return nil, fmt.Errorf("sub claim not found")
	}

	// Create the session object
	session := &KeycloakSession{
		Email:     claims["email"].(string),
		FirstName: claims["given_name"].(string),
		LastName:  claims["family_name"].(string),
		Username:  claims["preferred_username"].(string),
		UserId:    claims["sub"].(string),
	}
	return session, nil
}

func GetKeycloakSessionKey() key {
	return contextKey
}

func GetSessionFromContext(ctx context.Context) *KeycloakSession {
	sess, ok := ctx.Value(contextKey).(*KeycloakSession)
	if !ok {
		return nil
	}
	return sess
}
