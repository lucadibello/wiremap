package keycloak

import (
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

const (
	// OpenID Connect configuration
	openIDConnectConfiguration = "/realms/%s/.well-known/openid-configuration"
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

func (k *Keycloak) IsSessionValid(accessToken string) error {
	// Try to parse the JWT token from the request
	if _, err := jwt.Parse(accessToken, k.jwks.Keyfunc); err != nil {
		return err
	}
	return nil
}
