package osint

import (
	"fmt"

	"github.com/google/gopacket"
	"github.com/google/gopacket/layers"
	"github.com/lucadibello/Wiremap/decoder/internal/pcap"
)

type HostInformation struct {
	Os       string
	Services []string
	Hostname string
}

func ExtractHostInformation(hosts pcap.Host) {
	// Try to extract information about the host from the packets
	// Example:
	// - Operating system from TCP/IP packets (e.g. Windows, Linux, etc.)
	// - Services running on the host (e.g. SSH, HTTP, etc.)
	// - Hostname from DNS packets
	// - etc.

	// Try to understand which kind of packet we have by analyzing the payload (e.g. HTTP, DNS, etc.)
	for _, packet := range hosts.Packets {
		payload := packet.Layer7.Payload

		// Try to decode the payload as a DNS packet
		dns := &layers.DNS{}
		err := dns.DecodeFromBytes(payload, gopacket.NilDecodeFeedback)
		if err == nil {
			// We have a DNS packet!
			// Extract the hostname from the DNS packet
			// ...
			fmt.Println("DNS packet")

			// Check if this packet is a response or a request
			if dns.QR {
				// This is a response
				// Extract the hostname from the DNS packet
				// ...

				// Check if the response contains an IP address
				if len(dns.Answers) > 0 {
					// Extract the IP address from the DNS packet
					// ...
					fmt.Println("DNS IP:", dns.Answers[0].IP)
				}
			}

			// Print useful information about the DNS packet
			fmt.Println("DNS ID:", dns.ID)
			if len(dns.Questions) > 0 {
				fmt.Println("DNS QNAME:", dns.Questions[0].Name)
				fmt.Println("DNS QTYPE:", dns.Questions[0].Type)
			}
			continue
		}
	}
}
