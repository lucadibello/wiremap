export interface NetworkGraphInput {
  scanId: number
}

export interface NetworkGraphLink {
  hostId: string
}

export interface NetworkGraphNode {
  hostId: string
  links: NetworkGraphLink[]
}

export interface NetworkGraphData {
  nodes: NetworkGraphNode[]
}
