package converter

import (
	"time"

	graph "github.com/lucadibello/Wiremap/decoder/internal/graph/generated"
	"github.com/lucadibello/Wiremap/decoder/internal/pcap"
)

func ConvertPacket(scanId int64, packet pcap.SimplePacket) graph.Packet {
	// Convert the packet to an ElasticSearch indexable packet
	return graph.Packet{
		ScanID:                scanId,
		TransmissionTimestamp: packet.Timestamp,
		PacketSizeBytes:       packet.PacketLength,
		IsIpv4:                packet.Layer3.Version == 4,
		SourceMac:             packet.Layer2.SourceMacAddress,
		DestinationMac:        packet.Layer2.DestinationMacAddress,
		SourceIP:              packet.Layer3.SourceIpAddress,
		DestinationIP:         packet.Layer3.DestinationIpAddress,
		SourcePort:            packet.Layer4.SourcePort,
		DestinationPort:       packet.Layer4.DestinationPort,
		ProtocolName:          packet.Layer7.ProtocolName,
	}
}

func ConvertPackets(scanId int64, packets []pcap.SimplePacket) []interface{} {
	// Convert the packets to an ElasticSearch indexable packet
	timestamp := time.Now().Format(time.RFC3339)
	indexablePackets := make([]interface{}, 0, len(packets))
	for _, packet := range packets {
		converted := ConvertPacket(scanId, packet)
		converted.CreatedAt = timestamp
		indexablePackets = append(indexablePackets, converted)
	}
	return indexablePackets
}
