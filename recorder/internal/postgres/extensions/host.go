package extensions

import (
	"context"
	"fmt"

	"github.com/lucadibello/Wiremap/recorder/ent"

	"github.com/google/uuid"
)

func CreateHost(ctx context.Context, client *ent.Client, host *ent.Host) error {
	// Create a new host
	_, err := client.Host.Create().
		SetID(host.ID).
		SetIpv4(host.Ipv4).
		SetMAC(host.MAC).
		SetPacketsSent(host.PacketsSent).
		SetScanID(host.Edges.Scan.ID).
		Save(ctx)

	if err != nil {
		return err
	}

	return nil
}

func GetScanHosts(ctx context.Context, client *ent.Client, scanID string) ([]*ent.Host, error) {

	// Try to convert scanID from string to uuid.UUID
	_, err := uuid.Parse(scanID)
	if err != nil {
		return nil, fmt.Errorf("invalid scanID: %s. The scanID must be a valid UUID", scanID)
	}

	// Fetch all hosts from scan "scanID"
	// hosts, err := client.Host.Query().Where(host.HasScanWith(scan.ID(scanUUID))).All(ctx)
	if err != nil {
		return nil, err
	}
	return nil, nil
}
