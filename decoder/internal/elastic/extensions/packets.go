package extensions

import (
	"encoding/json"
	"fmt"

	"github.com/lucadibello/Wiremap/decoder/internal/elastic"
	graph "github.com/lucadibello/Wiremap/decoder/internal/graph/generated"
)

func SearchPackets(client *elastic.Elastic) ([]*graph.Packet, error) {
	// Search for all packets in the database
	packets, err := client.SearchDocuments("packet", map[string]interface{}{
		"query": map[string]interface{}{
			"match_all": map[string]interface{}{},
		},
	})

	if err != nil {
		return nil, err
	}

	// Empty slice of packets
	packetsSlice := make([]*graph.Packet, 0)
	for _, packet := range packets.Hits.Hits {
		// Create a new packet
		newPacket := graph.Packet{}
		// Unmarshal the packet to a struct
		err = json.Unmarshal(packet.Source, &newPacket)
		if err != nil {
			return nil, err
		}

		// Print the packet
		fmt.Println(newPacket)

		// Append the packet to the slice
		packetsSlice = append(packetsSlice, &newPacket)
	}

	// Return packets
	return packetsSlice, nil
}
