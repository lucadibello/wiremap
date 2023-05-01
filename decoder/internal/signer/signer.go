package signer

import (
	"time"

	"github.com/lucadibello/Wiremap/decoder/internal/config"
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

func VerifyChallengeToken(config *config.Config, token string) (bool, error) {
	// Create a signer
	signer, err := NewSigner(config)
	if err != nil {
		return false, err
	}

	// Verify the token
	claims, err := signer.VerifyJWT(token)
	if err != nil {
		return false, nil
	}

	// Check the claims
	if claims["iss"] != config.Signer.Claims.Issuer {
		return false, nil
	}
	if claims["aud"] != config.Signer.Challenge.Audience {
		return false, nil
	}

	// Return true
	return true, nil
}
