package signer

import (
	"decoder/internal/config"
	"time"
)

func GenerateChallengeToken(config *config.Config) (string, error) {
	// Create a signer
	signer, err := NewSigner(config)
	if err != nil {
		return "", err
	}

	// Convert the expiration time to a duration
	duration, err := time.ParseDuration(config.Signer.Challenge.ExpiresIn)
	if err != nil {
		return "", err
	}

	// Create a JWT token
	token, err := signer.CreateJWT(map[string]interface{}{
		"iss": config.Signer.Claims.Issuer,
		"aud": config.Signer.Challenge.Audience,
		"exp": time.Now().Add(duration).Unix(),
		"iat": time.Now().Unix(),
	})
	if err != nil {
		return "", err
	}

	// Return the token
	return token, nil
}
