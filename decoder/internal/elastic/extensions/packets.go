package extensions

import (
	"encoding/json"
	"fmt"
	"strings"

	"github.com/lucadibello/Wiremap/decoder/internal/elastic"
	"github.com/lucadibello/Wiremap/decoder/internal/graph/generated"
)

func convertResponseToPacket(response *elastic.ElasticSearchResponse) ([]*generated.Packet, error) {
	// Empty slice of packets
	packetsSlice := make([]*generated.Packet, 0)
	for _, packet := range response.Hits.Hits {
		// Create a new packet
		newPacket := generated.Packet{}
		// Unmarshal the packet to a struct
		err := json.Unmarshal(packet.Source, &newPacket)
		if err != nil {
			return nil, err
		}

		// Print the packet
		fmt.Println(newPacket)

		// Append the packet to the slice
		packetsSlice = append(packetsSlice, &newPacket)
	}
	return packetsSlice, nil
}

func SearchPackets(client *elastic.Elastic) ([]*generated.Packet, error) {
	// Search for all packets in the database
	response, err := client.SearchDocuments("packet", map[string]interface{}{
		"query": map[string]interface{}{
			"match_all": map[string]interface{}{},
		},
	})
	if err != nil {
		return nil, err
	}

	// Convert elastic response to packets
	packets, err := convertResponseToPacket(response)
	if err != nil {
		return nil, err
	}

	// Return packets
	return packets, nil
}

func PaginatedSearchPackets(client *elastic.Elastic, input *generated.PacketsInput, order *generated.PacketOrder, pagination *generated.PaginationInput) ([]*generated.Packet, error) {
	// Convert the order to a string
	sortOrder := "asc"
	if order != nil && order.IsValid() {
		sortOrder = strings.ToLower(order.String())
	}

	// Create the sort
	sort := []map[string]interface{}{}
	if order != nil {
		// Add the sort
		sort = append(sort, map[string]interface{}{
			"timestamp": map[string]interface{}{
				"order": sortOrder,
			},
		})
	}

	// Create the query
	query := map[string]interface{}{
		"query": map[string]interface{}{
			"term": map[string]interface{}{
				"scan_id": input.ScanID,
			},
		},
		"sort": sort,
	}

	// Search for all packets in the database
	response, err := client.SearchDocuments("packet", query)
	if err != nil {
		return nil, err
	}

	// Convert elastic response to packets
	packets, err := convertResponseToPacket(response)
	if err != nil {
		return nil, err
	}

	// Return packets
	return packets, nil
}
