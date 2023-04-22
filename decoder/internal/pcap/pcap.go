package pcap

import (
	"github.com/google/gopacket"
	"github.com/google/gopacket/layers"
	"github.com/google/gopacket/pcap"
)

type DataLinkLayer struct {
	SourceMacAddress      string
	DestinationMacAddress string
}

type NetworkLayer struct {
	Version              uint8
	CommonName           string
	SourceIpAddress      string
	DestinationIpAddress string
}

type TransportLayer struct {
	SourcePort      int
	DestinationPort int
}

type ApplicationLayer struct {
	Payload      []byte
	ProtocolName string
}

type SimplePacket struct {
	Layer2       DataLinkLayer
	Layer3       NetworkLayer
	Layer4       TransportLayer
	Layer7       ApplicationLayer
	Timestamp    string
	PacketLength int
	FlowID       int64
	HostID       int64
}

type Host struct {
	MacAddress     string
	IpAddress      string
	Packets        []*SimplePacket
	IsIpv4         bool
	ContactedHosts map[string]*Host
}

func decodeRawPort(rawPort []byte) int {
	return int(rawPort[0])<<8 + int(rawPort[1])
}

// Extract unique hosts from a PCAP file
func extractUniqueHosts(file string) ([]*Host, error) {
	// Ensure that the pcap file is readable
	handle, err := pcap.OpenOffline(file)
	if err != nil {
		return nil, err
	}
	defer handle.Close() // Close the file when we're done!

	packetSource := gopacket.NewPacketSource(handle, handle.LinkType())

	// Create map to store unique hosts (mac address - host object)
	networkLayerHosts := make(map[string]*Host)

	// Find all unique hosts in the PCAP file and store them in a map
	var flowCount int64 = 0
	for packet := range packetSource.Packets() {
		// Ensure that the packet is a valid Layer 3 packet
		if packet.NetworkLayer() == nil {
			continue
		}
		flowCount++

		// Create a new simple packet
		simplePacket := SimplePacket{
			FlowID: flowCount,
		}

		// Save Timestamp + Packet size
		timestamp := packet.Metadata().Timestamp.String() // FORMAT: 2013-02-26 23:07:35.952999 +0100 CET

		// Convert timestamp to format "2015-01-01T12:10:30Z"
		simplePacket.Timestamp = timestamp[:10] + "T" + timestamp[11:19] + "Z"

		// Convert timestamp to ISO 8601 format
		simplePacket.PacketLength = packet.Metadata().CaptureLength

		// Extract Link Layer information (Layer 2)
		simplePacket.Layer2.SourceMacAddress = packet.LinkLayer().LinkFlow().Src().String()
		simplePacket.Layer2.DestinationMacAddress = packet.LinkLayer().LinkFlow().Dst().String()

		// Extract network layer information (Layer 3)
		simplePacket.Layer3.SourceIpAddress = packet.NetworkLayer().NetworkFlow().Src().String()
		simplePacket.Layer3.DestinationIpAddress = packet.NetworkLayer().NetworkFlow().Dst().String()

		switch packet.NetworkLayer().(type) {
		case *layers.IPv4:
			simplePacket.Layer3.Version = 4
			simplePacket.Layer3.CommonName = "IPv4"
		case *layers.IPv6:
			simplePacket.Layer3.Version = 6
			simplePacket.Layer3.CommonName = "IPv6"
		default:
			simplePacket.Layer3.Version = 0
			simplePacket.Layer3.CommonName = "Unknown"
		}

		// (OPTIONAL) Extract transport layer information (Layer 4)
		if transport := packet.TransportLayer(); transport != nil {
			// Convert the port number to an integer
			simplePacket.Layer4.SourcePort = decodeRawPort(transport.TransportFlow().Src().Raw())
			simplePacket.Layer4.DestinationPort = decodeRawPort(transport.TransportFlow().Dst().Raw())

			// Extract application layer information (Layer 7)
			simplePacket.Layer7.ProtocolName = packet.TransportLayer().LayerType().String()
		}
		// (OPTIONAL) Extract application layer information (Layer 7)
		if app := packet.ApplicationLayer(); app != nil {
			simplePacket.Layer7.Payload = app.Payload()
		}

		// Determine if the destination host has been added to the host map
		if _, ok := networkLayerHosts[simplePacket.Layer2.DestinationMacAddress]; !ok {
			networkLayerHosts[simplePacket.Layer2.DestinationMacAddress] = &Host{
				MacAddress:     simplePacket.Layer2.DestinationMacAddress,
				IpAddress:      simplePacket.Layer3.DestinationIpAddress,
				IsIpv4:         simplePacket.Layer3.Version == 4,
				Packets:        []*SimplePacket{}, // Empty slice
				ContactedHosts: make(map[string]*Host),
			}
		}

		// Determine the protocol of the packet
		// Add the packet to the hosts map if it doesn't exist
		if _, ok := networkLayerHosts[simplePacket.Layer2.SourceMacAddress]; !ok {
			networkLayerHosts[simplePacket.Layer2.SourceMacAddress] = &Host{
				MacAddress: simplePacket.Layer2.SourceMacAddress,
				IpAddress:  simplePacket.Layer3.SourceIpAddress,
				IsIpv4:     simplePacket.Layer3.Version == 4,
				Packets:    []*SimplePacket{&simplePacket},
				ContactedHosts: map[string]*Host{
					simplePacket.Layer2.DestinationMacAddress: networkLayerHosts[simplePacket.Layer2.DestinationMacAddress],
				},
			}
		} else {
			// Check if host as already contacted the destination host
			src := networkLayerHosts[simplePacket.Layer2.SourceMacAddress]
			dst := networkLayerHosts[simplePacket.Layer2.DestinationMacAddress]

			// Check if the destination host has already an edge to the source host
			if _, ok := dst.ContactedHosts[simplePacket.Layer2.SourceMacAddress]; !ok {
				dst.ContactedHosts[simplePacket.Layer2.SourceMacAddress] = src
			}
			// Check if the source host has already an edge to the destination host
			if _, ok := src.ContactedHosts[simplePacket.Layer2.DestinationMacAddress]; !ok {
				src.ContactedHosts[simplePacket.Layer2.DestinationMacAddress] = dst
			}

			// Add the packet to the existing host
			src.Packets = append(dst.Packets, &simplePacket)
		}
	}

	// Return a splice of unique hosts
	hostArray := make([]*Host, 0, len(networkLayerHosts))
	for _, host := range networkLayerHosts {
		hostArray = append(hostArray, host)
	}
	return hostArray, nil
}

func DecodePcap(pcapFile string) ([]*Host, error) {
	// Extract unique hosts from the PCAP file
	return extractUniqueHosts(pcapFile)
}
