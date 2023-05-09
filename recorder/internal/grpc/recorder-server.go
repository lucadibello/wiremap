package grpc

import (
	"context"
	"log"

	pb "github.com/lucadibello/Wiremap/grpc/services/recorder"
	"github.com/lucadibello/Wiremap/recorder/ent"
	"github.com/lucadibello/Wiremap/recorder/ent/scan"
)

type recorderServer struct {
	pb.UnimplementedRecorderServer

	entClient *ent.Client
	logger    *log.Logger
}

func NewRecorderServer(entClient *ent.Client, logger *log.Logger) pb.RecorderServer {
	s := &recorderServer{
		entClient: entClient,
		logger:    logger,
	}
	return s
}

func (s *recorderServer) CheckScanAccess(ctx context.Context, input *pb.CheckScanAccessRequest) (*pb.CheckScanAccessResponse, error) {
	// Log request
	s.logger.Printf("[gRPC] Received request to check access for scan '%d' from user '%s'", input.ScanId, input.UserId)

	// Check if user has access to the scan
	hasAccess, err := s.entClient.Scan.Query().Where(scan.And(
		scan.ID(input.ScanId),
		scan.UserID(input.UserId),
	)).Exist(ctx)

	// Check for errors
	if err != nil {
		return nil, err
	}

	// Return response
	return &pb.CheckScanAccessResponse{
		HasAccess: hasAccess,
	}, nil
}

func (s *recorderServer) RecordScan(ctx context.Context, input *pb.CreateScanRequest) (*pb.CreateScanResponse, error) {
	// Log request
	s.logger.Printf("[gRPC] Received request to record a new scan from file %s (size: %d, hosts: %d, packets: %d)", input.FileName, input.FileSize, input.TotalHosts, input.TotalPackets)

	// Create scan input struct
	entInput := ent.CreateScanInput{
		Filename:     input.FileName,
		TotalHosts:   &input.TotalHosts,
		TotalPackets: &input.TotalPackets,
		FileSize:     &input.FileSize,
		UserID:       input.UserId,
	}

	// Create scan in database
	scan, err := s.entClient.Scan.Create().SetInput(entInput).Save(ctx)

	// Check for errors
	if err != nil {
		return nil, err
	}

	// Return created scan
	return &pb.CreateScanResponse{
		ScanId: int64(scan.ID),
	}, nil
}

func (s *recorderServer) RecordHost(ctx context.Context, input *pb.CreateHostRequest) (*pb.CreateHostResponse, error) {
	// Log request
	s.logger.Printf("[gRPC] Received request to record a new host for scan '%d' with IP %s and MAC %s", input.ScanId, input.Ip, input.Mac)

	// Create ent input struct
	entInput := ent.CreateHostInput{
		IsIpv4:      &input.IsIpv4,
		IP:          input.Ip,
		ScanID:      &input.ScanId,
		MAC:         input.Mac,
		PacketsSent: &input.PacketsSent,
	}

	// Save host in the database + relative scan_id foreign key
	host, err := s.entClient.Host.Create().
		SetInput(entInput).
		Save(ctx)

	// Check for errors
	if err != nil {
		s.logger.Printf("[gRPC] Error while saving host in database: %s", err)
		return nil, err
	}

	// Return created host
	return &pb.CreateHostResponse{
		HostId: int64(host.ID),
	}, nil
}
