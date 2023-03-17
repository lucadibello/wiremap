package main

import (
	"decoder/internal/decoder/config"
	"decoder/internal/decoder/pcap"
	"fmt"
)

// Define constants
const (
	// ConfigFile is the name of the config file
	ConfigFile = "configs/config.yaml"
)

func main() {
	// Print hello world!
	fmt.Println("Hello, World!")

	// Try to locate the config file
	_, err := config.GetConfig(ConfigFile)
	if err != nil {
		// Print the error
		fmt.Printf("Error: %s", err)
	}

	// Decode PCAP file from assets
	pcap.DecodePcap("assets/pcap/sample.pcap")
}
