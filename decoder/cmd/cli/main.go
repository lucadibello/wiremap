package main

import (
	"decoder/internal/config"
	"decoder/internal/elastic"
	"decoder/internal/logger"
	"decoder/internal/pcap"
	"decoder/internal/splashscreen"
	"fmt"
)

// Define constants
const (
	// ConfigFile is the name of the config file
	ConfigFile = "configs/config.yaml"
)

func main() {
	// Display splash screen
	splashscreen.Display()

	// Try to locate the config file
	config, err := config.GetConfig(ConfigFile)
	if err != nil {
		// Print the error
		panic(err)
	}

	// Create logger
	logger := logger.New(config)
	logger.Println("Starting application...")

	// Create elastic client
	elastic, err := elastic.GetElasticClient(&config, logger)
	if err != nil {
		logger.Fatal(err)
	}
	err = elastic.CreateIndices()
	if err != nil {
		logger.Fatal(err)
	}

	// Decode PCAP file from assets
	hosts := pcap.DecodePcap("assets/pcap/bigFlows.pcap")
	// Print the unique hosts
	fmt.Println("Unique hosts:")
	total := 0
	for _, host := range hosts {
		// Sum packets
		total += len(host.Packets)
	}
	fmt.Printf("%d packets", total)
}
