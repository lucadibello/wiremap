package converter

import (
	"time"

	"github.com/lucadibello/Wiremap/decoder/internal/pcap"
)

// Create an indexable packet
type IndexablePacket struct {
	ScanID                int64  `json:"scan_id"`
	TransmissionTimestamp string `json:"transmission_timestamp"`
	PacketSizeBytes       int    `json:"packet_size_bytes"`
	IsIpv4                bool   `json:"is_ipv4"`
	SourceMac             string `json:"source_mac"`
	DestinationMac        string `json:"destination_mac"`
	SourceIP              string `json:"source_ip"`
	DestinationIP         string `json:"destination_ip"`
	SourcePort            int    `json:"source_port"`
	DestinationPort       int    `json:"destination_port"`
	ProtocolName          string `json:"protocol_name"`
	FlowID                int64  `json:"flow_id"`
	HostID                int64  `json:"host_id"`
	CreatedAt             string `json:"created_at"`
}

func ConvertPacket(scanId int64, packet *pcap.SimplePacket) IndexablePacket {
	// Convert the packet to an ElasticSearch indexable packet
	return IndexablePacket{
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
		FlowID:                packet.FlowID,
		HostID:                packet.HostID,
	}
}

func ConvertPackets(scanId int64, packets []*pcap.SimplePacket) []*IndexablePacket {
	// Convert the packets to an ElasticSearch indexable packet
	timestamp := time.Now().Format(time.RFC3339)
	indexablePackets := make([]*IndexablePacket, 0, len(packets))
	for _, packet := range packets {
		converted := ConvertPacket(scanId, packet)
		converted.CreatedAt = timestamp
		indexablePackets = append(indexablePackets, &converted)
	}
	return indexablePackets
}
