package mapper

type NetworkMap struct {
	Nodes []Node `json:"nodes"`
	Edges []Edge `json:"edges"`
}

type Node struct {
	HostID int64 `json:"id"`
}

type Edge struct {
	SourceHostId int64 `json:"from"`
	TargetHostId int64 `json:"to"`
}

func NewNetworkMap() *NetworkMap {
	return &NetworkMap{
		Nodes: make([]Node, 0),
		Edges: make([]Edge, 0),
	}
}

func (n *NetworkMap) AddNode(hostID int64) {
	n.Nodes = append(n.Nodes, Node{
		HostID: hostID,
	})
}

func (n *NetworkMap) AddEdge(sourceHostID int64, targetHostID int64) {
	n.Edges = append(n.Edges, Edge{
		SourceHostId: sourceHostID,
		TargetHostId: targetHostID,
	})
}

func (n *NetworkMap) HasEdge(sourceHostID int64, targetHostID int64) bool {
	for _, edge := range n.Edges {
		if edge.SourceHostId == sourceHostID && edge.TargetHostId == targetHostID {
			return true
		}
	}
	return false
}
