package main

import (
	"decoder/internal/config"
	"decoder/internal/pcap"
	"fmt"
	"time"
)

// Define constants
const (
	// ConfigFile is the name of the config file
	ConfigFile = "configs/config.yaml"
)

func main() {
	// Save start time
	start := time.Now()

	// Print hello world!
	fmt.Println("Hello, World!")

	// Try to locate the config file
	_, err := config.GetConfig(ConfigFile)
	if err != nil {
		// Print the error
		fmt.Printf("Error: %s", err)
	}

	// Decode PCAP file from assets
	hosts := pcap.DecodePcap("assets/pcap/bigFlows.pcap")

	// Print the unique hosts
	fmt.Println("Unique hosts:")
	for _, host := range hosts {
		fmt.Println(host.Packets[len(host.Packets)-1].Layer7.ProtocolName)
	}

	// Print the elapsed time
	fmt.Printf("Elapsed time: %s", time.Since(start))
}
