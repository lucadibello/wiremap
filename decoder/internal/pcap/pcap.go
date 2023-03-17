package pcap

import (
	"fmt"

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
	SourcePort      string
	DestinationPort string
}

type ApplicationLayer struct {
	Payload      []byte
	ProtocolName string
}

type SimplePacket struct {
	Layer2         DataLinkLayer
	Layer3         NetworkLayer
	Layer4         TransportLayer
	Layer7         ApplicationLayer
	Timestamp      string
	PacketLength   string
	PacketMetadata string
}

type Host struct {
	MacAddress string
	IpAddress  string
	Packets    []SimplePacket
}

// Extract unique hosts from a PCAP file
func extractUniqueHosts(pcapFilePath string) []Host {
	// Ensure that the pcap file is readable
	fmt.Println("Extracting IPs from PCAP file...")
	handle, err := pcap.OpenOffline(pcapFilePath)
	if err != nil {
		panic(err)
	}
	defer handle.Close() // Close the file when we're done!

	packetSource := gopacket.NewPacketSource(handle, handle.LinkType())

	// Create map to store unique hosts (mac address - host object)
	networkLayerHosts := make(map[string]*Host)

	// Find all unique hosts in the PCAP file and store them in a map
	for packet := range packetSource.Packets() {

		// Ensure that the packet is a valid Layer 3 packet
		if packet.NetworkLayer() == nil {
			continue
		}

		// Create a new simple packet
		simplePacket := SimplePacket{}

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
			simplePacket.Layer4.SourcePort = transport.TransportFlow().Src().String()
			simplePacket.Layer4.DestinationPort = transport.TransportFlow().Dst().String()
			// Extract application layer information (Layer 7)
			simplePacket.Layer7.ProtocolName = packet.TransportLayer().LayerType().String()
		}
		// (OPTIONAL) Extract application layer information (Layer 7)
		if app := packet.ApplicationLayer(); app != nil {
			simplePacket.Layer7.Payload = app.Payload()
		}

		// Determine the protocol of the packet
		// Add the packet to the hosts map if it doesn't exist
		if _, ok := networkLayerHosts[simplePacket.Layer2.SourceMacAddress]; !ok {
			networkLayerHosts[simplePacket.Layer2.SourceMacAddress] = &Host{
				MacAddress: simplePacket.Layer2.SourceMacAddress,
				IpAddress:  simplePacket.Layer3.SourceIpAddress,
				Packets:    []SimplePacket{simplePacket},
			}
		} else {
			// Add the packet to the existing host
			networkLayerHosts[simplePacket.Layer2.SourceMacAddress].Packets = append(networkLayerHosts[simplePacket.Layer2.SourceMacAddress].Packets, simplePacket)
		}
	}

	// Print the unique hosts
	fmt.Println("Unique hosts:")
	for _, host := range networkLayerHosts {
		fmt.Printf("%s: %d packets \n", host.IpAddress, len(host.Packets))
	}

	// Return a splice of unique hosts
	hostArray := make([]Host, 0, len(networkLayerHosts))
	for _, host := range networkLayerHosts {
		hostArray = append(hostArray, *host)
	}
	return hostArray
}

func DecodePcap(pcapFilePath string) []Host {
	// Extract unique hosts from the PCAP file
	return extractUniqueHosts(pcapFilePath)
}
