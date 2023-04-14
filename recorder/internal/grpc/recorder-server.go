package grpc

import (
	"context"

	pb "github.com/lucadibello/Wiremap/grpc/services/recorder"
	"github.com/lucadibello/Wiremap/recorder/ent"
)

type recorderServer struct {
	pb.UnimplementedRecorderServer

	entClient *ent.Client
}

func NewRecorderServer(entClient *ent.Client) pb.RecorderServer {
	s := &recorderServer{
		entClient: entClient,
	}
	return s
}

func (s *recorderServer) RecordScan(ctx context.Context, input *pb.CreateScanRequest) (*pb.CreateScanResponse, error) {
	// Create scan input struct
	entInput := ent.CreateScanInput{
		Filename:     input.FileName,
		TotalHosts:   &input.TotalHosts,
		TotalPackets: &input.TotalPackets,
		FileSize:     &input.FileSize,
	}

	// Create scan in database
	scan, err := s.entClient.Scan.Create().SetInput(entInput).Save(ctx)

	// Check for errors
	if err != nil {
		return nil, err
	}

	// Return created scan
	return &pb.CreateScanResponse{
		ScanId: int32(scan.ID),
	}, nil
}

func (s *recorderServer) RecordHost(ctx context.Context, input *pb.CreateHostRequest) (*pb.CreateHostResponse, error) {
	return nil, nil
}
