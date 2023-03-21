package converter

import (
	"decoder/internal/pcap"
	"time"
)

type IndexablePacket struct {
	CreatedAt             string `json:"created_at"`
	TransmissionTimestamp string `json:"transmission_timestamp"`
	PacketSizeBytes       int    `json:"packet_size_bytes"`
	IsIpv4                bool   `json:"is_ipv4"`
	SourceMac             string `json:"source_mac"`
	DestinationMac        string `json:"destination_mac"`
	SourceIp              string `json:"source_ip"`
	DestinationIp         string `json:"destination_ip"`
	SourcePort            string `json:"source_port"`
	DestinationPort       string `json:"destination_port"`
	ProtocolName          string `json:"protocol_name"`
}

func ConvertPacket(packet pcap.SimplePacket) IndexablePacket {
	// Convert the packet to an ElasticSearch indexable packet
	return IndexablePacket{
		TransmissionTimestamp: packet.Timestamp,
		PacketSizeBytes:       packet.PacketLength,
		IsIpv4:                packet.Layer3.Version == 4,
		SourceMac:             packet.Layer2.SourceMacAddress,
		DestinationMac:        packet.Layer2.DestinationMacAddress,
		SourceIp:              packet.Layer3.SourceIpAddress,
		DestinationIp:         packet.Layer3.DestinationIpAddress,
		SourcePort:            packet.Layer4.SourcePort,
		DestinationPort:       packet.Layer4.DestinationPort,
		ProtocolName:          packet.Layer7.ProtocolName,
	}
}

func ConvertPackets(packets []pcap.SimplePacket) []interface{} {
	// Convert the packets to an ElasticSearch indexable packet
	timestamp := time.Now().Format(time.RFC3339)
	indexablePackets := make([]interface{}, 0, len(packets))
	for _, packet := range packets {
		converted := ConvertPacket(packet)
		converted.CreatedAt = timestamp
		indexablePackets = append(indexablePackets, converted)
	}
	return indexablePackets
}
