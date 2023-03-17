package main

import (
	"decoder/internal/decoder/pcap"
	"fmt"
)

func main() {
	fmt.Println("Hello, World!")

	// Decode PCAP file from assets
	pcap.DecodePcap()
}
