package main

import (
	"decoder/internal/config"
	"decoder/internal/converter"
	"decoder/internal/elastic"
	"decoder/internal/logger"
	"decoder/internal/pcap"
	"decoder/internal/splashscreen"
	"time"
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

	// Record the start time
	startTime := time.Now()

	// Decode PCAP file from assets
	hosts := pcap.DecodePcap("assets/pcap/bigFlows.pcap")

	// Log the time took to decode the PCAP file
	logger.Printf("Decoded PCAP file in %s. Found %d unique hosts.", time.Since(startTime), len(hosts))

	// Now, we can index the hosts and its packets
	startTime = time.Now()
	for _, host := range hosts {
		logger.Printf("Indexing host '%s'", host.MacAddress)

		// Remove the packet array from the host
		err := elastic.BulkIndexDocuments("packet", converter.ConvertPackets(host.Packets))
		if err != nil {
			logger.Printf("Error while indexing packet %s: %s", host.MacAddress, err)
		}
	}
	logger.Printf("Indexed %d hosts in %s", len(hosts), time.Since(startTime))
}
