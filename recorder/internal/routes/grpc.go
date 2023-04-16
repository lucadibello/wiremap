package routes

import (
	"crypto"
	"crypto/rand"
	"crypto/rsa"
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"log"
	"net"
	"net/url"
	"os"
	"time"

	"github.com/johanbrandhorst/certify"
	"github.com/johanbrandhorst/certify/issuers/vault"
	pb "github.com/lucadibello/Wiremap/grpc/services/recorder"
	"github.com/lucadibello/Wiremap/recorder/ent"
	"github.com/lucadibello/Wiremap/recorder/internal/config"
	services "github.com/lucadibello/Wiremap/recorder/internal/grpc"
	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials"
)

type RSA struct {
	bits int
}

func (r RSA) Generate() (crypto.PrivateKey, error) {
	return rsa.GenerateKey(rand.Reader, r.bits)
}

func vaultCert(certificateName string) (credentials.TransportCredentials, error) {
	// Read certificate from Vault
	f, err := os.ReadFile(certificateName)
	if err != nil {
		return nil, fmt.Errorf("failed to read certificate from Vault: %w", err)
	}
	cp := x509.NewCertPool()
	if !cp.AppendCertsFromPEM(f) {
		return nil, fmt.Errorf("failed to parse certificate from Vault")
	}

	// Create Certify issuer
	issuer := &vault.Issuer{
		URL: &url.URL{
			Scheme: "https",
			Host:   "0.0.0.0:8200",
		},
		TLSConfig: &tls.Config{
			RootCAs: cp,
		},
		Token: "Wiremap",
		Role:  "grpc",
	}
	cfg := certify.CertConfig{
		SubjectAlternativeNames: []string{"localhost"},
		IPSubjectAlternativeNames: []net.IP{
			net.ParseIP("127.0.0.1"),
			net.ParseIP("::1"),
			net.ParseIP("0.0.0.0"),
		},
		KeyGenerator: RSA{bits: 2048},
	}
	c := &certify.Certify{
		CommonName:  "localhost",
		Issuer:      issuer,
		Cache:       certify.NewMemCache(),
		CertConfig:  &cfg,
		RenewBefore: 24 * time.Hour,
	}
	tlsConfig := &tls.Config{
		GetCertificate: c.GetCertificate,
	}
	return credentials.NewTLS(tlsConfig), nil
}

func StartGRPCServer(config *config.Config, entClient *ent.Client, logger *log.Logger) error {
	// Start listening
	logger.Println("Starting gRPC server...")
	address := fmt.Sprintf("%s:%d", config.Grpc.Host, config.Grpc.Port)
	lis, err := net.Listen("tcp", address)
	if err != nil {
		return err
	}

	// Read certificate from vault
	creds, err := vaultCert("ca.cert")
	if err != nil {
		return fmt.Errorf("failed to read certificate from Vault: %w", err)
	}
	opts := []grpc.ServerOption{
		grpc.Creds(creds),
	}

	logger.Println("gRPC server started at grpc://" + address)

	// Create gRPC server + register services
	server := grpc.NewServer(opts)
	pb.RegisterRecorderServer(server, services.NewRecorderServer(entClient, logger))

	// Print list of registered services
	logger.Println("Registered gRPC services: ")
	counter := 0
	for _, service := range server.GetServiceInfo() {
		counter++
		logger.Printf("\t%d) %s", counter, service.Metadata)
	}

	// Start gRPC server
	return server.Serve(lis)
}
