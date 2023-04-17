package routes

import (
	"fmt"
	"log"
	"net"

	pb "github.com/lucadibello/Wiremap/grpc/services/recorder"
	"github.com/lucadibello/Wiremap/recorder/ent"
	"github.com/lucadibello/Wiremap/recorder/internal/config"
	services "github.com/lucadibello/Wiremap/recorder/internal/grpc"
	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials"
)

func StartGRPCServer(config *config.Config, entClient *ent.Client, logger *log.Logger) error {
	// Start listening
	logger.Println("Starting gRPC server...")
	address := fmt.Sprintf("%s:%d", config.Grpc.Host, config.Grpc.Port)
	lis, err := net.Listen("tcp", address)
	if err != nil {
		return err
	}

	opts := []grpc.ServerOption{}
	if config.Grpc.Tls.Enabled {
		// Load certificate from file
		creds, err := credentials.NewServerTLSFromFile(config.Grpc.Tls.CertFilePath, config.Grpc.Tls.KeyFilePath)
		if err != nil {
			return err
		}
		logger.Println("gRPC TLS has been enabled")
		opts = append(opts, grpc.Creds(creds))
	}

	// Create gRPC server + register services
	server := grpc.NewServer(opts...)
	pb.RegisterRecorderServer(server, services.NewRecorderServer(entClient, logger))
	logger.Println("gRPC server started at grpc://" + address)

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
