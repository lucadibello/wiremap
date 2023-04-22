package mapper

import (
	"fmt"

	"github.com/lucadibello/Wiremap/decoder/internal/pcap"
)

type NetworkMapUtility struct {
	Nodes        map[int64]*Node
	idDictionary map[string]*int64
}

type NetworkMap struct {
	Nodes []*Node `json:"nodes"`
}

type Node struct {
	HostID int64    `json:"id"`
	Edges  []*int64 `json:"edges"`
}

func NewNetworkMap(hosts []*pcap.Host, idDictionary map[string]*int64) (*NetworkMapUtility, error) {
	// Create empty network map
	networkMapUtility := &NetworkMapUtility{
		idDictionary: idDictionary,
		Nodes:        make(map[int64]*Node),
	}

	// Add hosts to the map
	for _, host := range hosts {
		// Convert host.ContactedHosts to a slice of hosts
		contactedHosts := make([]*pcap.Host, 0)
		for _, contactedHost := range host.ContactedHosts {
			contactedHosts = append(contactedHosts, contactedHost)
		}

		// Add host to the map
		err := networkMapUtility.AddNode(host, contactedHosts)
		if err != nil {
			return nil, err
		}
	}

	return networkMapUtility, nil
}

func (n *NetworkMapUtility) AddNode(host *pcap.Host, edges []*pcap.Host) error {
	// Get host ID from dictionary
	hostId, ok := n.idDictionary[host.MacAddress]
	if !ok {
		return fmt.Errorf("host ID not found in dictionary. Please, you have to index the hosts before adding them to the network map")
	}

	// Check if the host is already in the map
	if _, ok := n.Nodes[*hostId]; !ok {
		// Create array of int64 for the edges
		edgesIds := make([]*int64, 0)
		for _, edge := range edges {
			// Get host ID from dictionary
			edgeId, ok := n.idDictionary[edge.MacAddress]
			if !ok {
				return fmt.Errorf("host ID not found in dictionary. Please, you have to index the hosts before adding them to the network map")
			} else {
				edgesIds = append(edgesIds, edgeId)
			}
		}

		// Add host to the map
		n.Nodes[*hostId] = &Node{
			HostID: *hostId,
			Edges:  edgesIds,
		}

		return nil
	} else {
		return fmt.Errorf("host already in the network map")
	}
}

func (n *NetworkMap) String() string {
	// Create empty string
	stringMap := ""

	// Add nodes
	for _, node := range n.Nodes {
		stringMap += fmt.Sprintf("%d -> ", node.HostID)
		for _, edge := range node.Edges {
			stringMap += fmt.Sprintf("%d, ", *edge)
		}
		stringMap += "\n"
	}

	return stringMap
}

func (n *NetworkMapUtility) GetNetworkMap() *NetworkMap {
	// Create empty network map
	networkMap := &NetworkMap{
		Nodes: make([]*Node, 0),
	}

	// Add nodes
	for _, node := range n.Nodes {
		networkMap.Nodes = append(networkMap.Nodes, node)
	}

	return networkMap
}
