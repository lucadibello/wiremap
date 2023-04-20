package extensions

import (
	"encoding/json"
	"fmt"
	"strings"

	"github.com/lucadibello/Wiremap/decoder/internal/elastic"
	"github.com/lucadibello/Wiremap/decoder/internal/graph/generated"
	cursor "github.com/lucadibello/Wiremap/decoder/internal/graph/pagination"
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
		// Set the ID (not included in the JSON)
		newPacket.ID = packet.ID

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
	// ADd scan ID
	musts := make([]map[string]interface{}, 0)
	musts = append(musts, map[string]interface{}{
		"term": map[string]interface{}{
			"scan_id": input.ScanID,
		},
	})

	// Add host ID
	if input.HostID != nil {
		musts = append(musts, map[string]interface{}{
			"term": map[string]interface{}{
				"host_id": input.HostID,
			},
		})
	}

	// Create the basic query
	query := map[string]interface{}{
		"query": map[string]interface{}{
			"bool": map[string]interface{}{
				"must": musts,
			},
		},
	}

	// Create the sort slice if needed
	if order != nil && order.IsValid() {
		// Convert the order to a string
		sortOrder := strings.ToLower(order.String())
		// Add the sort
		query["sort"] = map[string]interface{}{
			"flow_id": map[string]interface{}{
				"order": sortOrder,
			},
		}
	} else {
		// Add the sort default sort order
		query["sort"] = map[string]interface{}{
			"flow_id": map[string]interface{}{
				"order": "asc",
			},
		}
	}

	// Convert the pagination to a string
	if pagination != nil {
		// Check if user passed the size parameter
		if pagination.First != nil {
			// Set the from
			query["size"] = pagination.First
		}

		// Check if user passed the after parameter
		if pagination.After != nil {
			// Try to decode the cursor (index + timestamp)
			decodedCursor, err := cursor.DecodeCursor(pagination.After)
			if err != nil {
				return nil, fmt.Errorf("cursor %s is not valid", *pagination.After)
			}
			// Search after the given ID
			query["search_after"] = []interface{}{decodedCursor.FlowID}
		}
	}

	// Print query JSON
	queryJSON, _ := json.Marshal(query)
	println(string(queryJSON))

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

func CountPackets(client *elastic.Elastic, input *generated.PacketsInput) (int64, error) {
	// ADd scan ID
	musts := make([]map[string]interface{}, 0)
	musts = append(musts, map[string]interface{}{
		"term": map[string]interface{}{
			"scan_id": input.ScanID,
		},
	})

	// Add host ID
	if input.HostID != nil {
		musts = append(musts, map[string]interface{}{
			"term": map[string]interface{}{
				"host_id": input.HostID,
			},
		})
	}

	// Create the basic query
	query := map[string]interface{}{
		"query": map[string]interface{}{
			"bool": map[string]interface{}{
				"must": musts,
			},
		},
	}

	// Count packets
	count, err := client.CountDocuments("packet", query)
	if err != nil {
		return 0, err
	}

	return count, nil
}
