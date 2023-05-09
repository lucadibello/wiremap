package grpcclient

import (
	"context"
	"fmt"
	"time"

	"github.com/lucadibello/Wiremap/decoder/internal/config"
	"github.com/lucadibello/Wiremap/decoder/internal/pcap"
	pb "github.com/lucadibello/Wiremap/grpc/services/recorder"
	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials"
	"google.golang.org/grpc/credentials/insecure"
)

type grpcClientInterface struct {
	conn *grpc.ClientConn
}

type GrpcRecorderClient struct {
	grpcClientInterface

	Client pb.RecorderClient
}

func newConnection(config *config.Config) (*grpc.ClientConn, error) {
	var opts []grpc.DialOption

	// Create secure connection
	if config.Recorder.Grpc.Tls.Enabled {
		creds, err := credentials.NewClientTLSFromFile(config.Recorder.Grpc.Tls.CaFilePath, "")
		if err != nil {
			return nil, fmt.Errorf("could not load tls cert: %s", err)
		}
		opts = append(opts, grpc.WithTransportCredentials(creds))
	} else {
		opts = append(opts, grpc.WithTransportCredentials(insecure.NewCredentials()))
	}

	// Build server address
	address := fmt.Sprintf("%s:%d", config.Recorder.Grpc.Host, config.Recorder.Grpc.Port)

	// Dial the server
	conn, err := grpc.Dial(address, opts...)
	if err != nil {
		return nil, err
	}
	return conn, nil
}

func CreateRecorderGrpcClient(config *config.Config) (*GrpcRecorderClient, error) {
	conn, err := newConnection(config)
	if err != nil {
		return nil, err
	}

	recorderClient := pb.NewRecorderClient(conn)

	return &GrpcRecorderClient{
		grpcClientInterface: grpcClientInterface{
			conn: conn,
		},
		Client: recorderClient,
	}, nil
}

func (c *grpcClientInterface) Close() {
	c.conn.Close()
}

func (c *GrpcRecorderClient) RegisterNewHost(ctx context.Context, scanId int64, totalPackets int64, host *pcap.Host, timeout time.Duration) (*pb.CreateHostResponse, error) {
	// Create timeout context
	timeoutContext, cancel := context.WithTimeout(ctx, timeout)
	defer cancel()

	// Create create host	 request
	createHostRequest := &pb.CreateHostRequest{
		ScanId:      scanId,
		Mac:         host.MacAddress,
		PacketsSent: totalPackets,
		Ip:          host.IpAddress,
		IsIpv4:      host.IsIpv4,
	}

	// Send request
	hostResponse, err := c.Client.RecordHost(timeoutContext, createHostRequest)
	if err != nil {
		return nil, err
	}
	return hostResponse, nil
}
