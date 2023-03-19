package main

import (
	"decoder/internal/config"
	"decoder/internal/elastic"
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
	config, err := config.GetConfig(ConfigFile)
	if err != nil {
		// Print the error
		panic(err)
	}

	elastic, err := elastic.GetElasticClient(&config)
	if err != nil {
		panic(err)
	}
	err = elastic.CreateIndices()
	if err != nil {
		panic(err)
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

	// Print the elapsed time
	fmt.Printf("Elapsed time: %s", time.Since(start))
}
