package signer

import (
	"crypto/rsa"
	"github.com/lucadibello/Wiremap/decoder/internal/config"
	"io/ioutil"

	"github.com/golang-jwt/jwt/v5"
)

// Signer is a JWT signer
type Signer struct {
	config     *config.Config
	privateKey *rsa.PrivateKey
	publicKey  *rsa.PublicKey
}

func NewSigner(config *config.Config) (*Signer, error) {
	// Load the private key
	bytes, err := ioutil.ReadFile(config.Signer.Certificates.PrivateKeyPath)
	if err != nil {
		return nil, err
	}

	// Parse the private key
	privateKey, err := jwt.ParseRSAPrivateKeyFromPEM(bytes)
	if err != nil {
		return nil, err
	}

	// Load the public key
	bytes, err = ioutil.ReadFile(config.Signer.Certificates.PublicKeyPath)
	if err != nil {
		return nil, err
	}
	// Parse the public key
	publicKey, err := jwt.ParseRSAPublicKeyFromPEM(bytes)
	if err != nil {
		return nil, err
	}

	return &Signer{
		config:     config,
		privateKey: privateKey,
		publicKey:  publicKey,
	}, nil
}

// Create a JWT token with the given claims
func (s *Signer) CreateJWT(claims map[string]interface{}) (string, error) {
	token := jwt.NewWithClaims(jwt.SigningMethodRS256, jwt.MapClaims(claims))
	// Sign the token and return it
	return token.SignedString(s.privateKey)
}

// Verify a JWT token and return the claims
func (s *Signer) VerifyJWT(tokenString string) (map[string]interface{}, error) {
	// Decode the token string
	token, err := jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
		return s.publicKey, nil
	})

	if err != nil {
		return nil, err
	}

	// Check if the token is valid
	if !token.Valid {
		return nil, err
	}

	// Return the claims
	return token.Claims.(jwt.MapClaims), nil
}
