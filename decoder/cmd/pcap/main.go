package main

import (
	"fmt"

	"github.com/lucadibello/Wiremap/decoder/internal/pcap"
	"github.com/lucadibello/Wiremap/decoder/internal/pcap/osint"
)

func main() {
	fmt.Println("Hello, World!")

	// Create PCAP scanner
	hosts, err := pcap.DecodePcap("assets/pcap/bigFlows.pcap")
	if err != nil {
		panic(err)
	}
	for _, host := range hosts {
		osint.ExtractHostInformation(host)
		break
	}
}
