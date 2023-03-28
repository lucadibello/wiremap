package extensions

import (
	"context"
	"recorder/ent"
)

func CreateHost(ctx context.Context, client *ent.Client, host *ent.Host) error {
	// Create a new host
	_, err := client.Host.Create().
		SetID(host.ID).
		SetIpv4(host.Ipv4).
		SetMAC(host.MAC).
		SetPacketsSent(host.PacketsSent).
		Save(ctx)

	if err != nil {
		return err
	}

	return nil
}
