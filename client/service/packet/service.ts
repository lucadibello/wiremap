export interface PacketsByHostInput {
  hostId: number
  scanId: number
  pagination: PaginationInput
}

export interface PaginationInput {
  after?: string | null
  first: number
}

// Define the Packet type
export type Packet = {
  id: string
  created_at: string
  packet_size_bytes: number
  transmission_timestamp: string
  is_ipv4: boolean
  source_mac: string
  destination_mac: string
  source_ip: string
  destination_ip: string
  source_port: number
  destination_port: number
  protocol_name: string
  flow_id: string
  host_id: string
}

// Define the response type for the query
export interface PacketsByHostData {
  packetsByHost: Packet[]
  totalCount: number
  pageInfo: {
    endCursor: string
    startCursor: string
    hasPreviousPage: boolean
    hasNextPage: boolean
  }
}
