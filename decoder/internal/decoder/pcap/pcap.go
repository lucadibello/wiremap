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
func extractUniqueHosts(pcapFilePath string) {
	// Ensure that the pcap file is readable
	fmt.Println("Extracting IPs from PCAP file...")
	if handle, err := pcap.OpenOffline(pcapFilePath); err != nil {
		panic(err)
	} else {
		defer handle.Close()
		packetSource := gopacket.NewPacketSource(handle, handle.LinkType())

		// Create map to store unique hosts (mac address - host object)
		networkLayerHosts := make(map[string]*Host)

		// Find all unique hosts in the PCAP file and store them in a map
		for packet := range packetSource.Packets() {
			// Create a new simple packet
			simplePacket := SimplePacket{}

			// Ensure that the packet is a valid Layer 3 packet
			if packet.NetworkLayer() == nil {
				continue
			}

			// Extract data link layer information (Layer 2)
			if link := packet.LinkLayer(); link != nil {
				simplePacket.Layer2.SourceMacAddress = link.LinkFlow().Src().String()
				simplePacket.Layer2.DestinationMacAddress = link.LinkFlow().Dst().String()
			}
			// Extract network layer information (Layer 3)
			if net := packet.NetworkLayer(); net != nil {
				simplePacket.Layer3.SourceIpAddress = net.NetworkFlow().Src().String()
				simplePacket.Layer3.DestinationIpAddress = net.NetworkFlow().Dst().String()

				// Determine if IP is IPv4 or IPv6
				if net.LayerType() == layers.LayerTypeIPv4 {
					simplePacket.Layer3.Version = 4
					simplePacket.Layer3.CommonName = "IPv4"
				} else if net.LayerType() == layers.LayerTypeIPv6 {
					simplePacket.Layer3.Version = 6
					simplePacket.Layer3.CommonName = "IPv6"
				} else {
					simplePacket.Layer3.Version = 0
					simplePacket.Layer3.CommonName = "Unknown"
				}
			}
			// Extract transport layer information (Layer 4)
			if transport := packet.TransportLayer(); transport != nil {
				simplePacket.Layer4.SourcePort = transport.TransportFlow().Src().String()
				simplePacket.Layer4.DestinationPort = transport.TransportFlow().Dst().String()
			}
			// Extract application layer information (Layer 7)
			if app := packet.ApplicationLayer(); app != nil {
				simplePacket.Layer7.Payload = app.Payload()
			}

			// Determine the protocol of the packet
			if packet.TransportLayer() != nil {
				simplePacket.Layer7.ProtocolName = packet.TransportLayer().LayerType().String()
			} else {
				simplePacket.Layer7.ProtocolName = "Unknown"
			}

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
	}
}

func DecodePcap(pcapFilePath string) {
	// Extract unique hosts from the PCAP file
	extractUniqueHosts(pcapFilePath)
}
