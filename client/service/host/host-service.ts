import { PaginatedResponse, client } from '@/lib/apollo'
import { Host } from './service'
import { gql, useQuery } from '@apollo/client'
import {
  NetworkGraphData,
  NetworkGraphInput,
} from '@/service/networkgraph/service'
import {
  Packet,
  PacketsByHostData,
  PacketsByHostInput,
} from '../packet/service'

const getHosts = async (): Promise<Host[]> => {
  const { data } = await client.query<PaginatedResponse<'hosts', Host>>({
    query: gql`
      query {
        hosts {
          totalCount
          edges {
            node {
              id
              isIpv4
              ip
              mac
              packetsSent
            }
          }
        }
      }
    `,
  })

  return data.hosts.edges.map(edge => edge.node)
}

const getNetworkGraph = async (
  input: NetworkGraphInput
): Promise<NetworkGraphData> => {
  const { data } = await client.query<{ networkGraph: NetworkGraphData }>({
    query: gql`
      query NetworkGraph($input: NetworkGraphInput!) {
        networkGraph(input: $input) {
          nodes {
            hostId
            links {
              hostId
            }
          }
        }
      }
    `,
    variables: {
      input: {
        scanId: input.scanId,
      },
    },
  })

  return data.networkGraph
}

const getPacketsFromScanId = async (
  input: NetworkGraphInput
): Promise<Packet[]> => {
  const { data } = await client.query<{ packets: { nodes: Packet[] } }>({
    query: gql`
      query PacketsFromScanId($input: PacketsInput!) {
        packets(input: $input) {
          totalCount
          nodes {
            id
            scan_id
            created_at
            packet_size_bytes
            transmission_timestamp
            is_ipv4
            source_mac
            destination_mac
            source_ip
            destination_ip
            source_port
            destination_port
            protocol_name
            flow_id
            host_id
          }
        }
      }
    `,
    variables: {
      input: {
        scanId: input.scanId,
      },
    },
  })

  return data.packets.nodes
}

const getPacketsByHost = async (
  input: PacketsByHostInput
): Promise<PacketsByHostData> => {
  const { data } = await client.query<{
    packets: {
      totalCount: number
      edges: {
        node: Packet
      }[]
      pageInfo: {
        endCursor: string
        startCursor: string
        hasPreviousPage: boolean
        hasNextPage: boolean
      }
    }
  }>({
    query: gql`
      query Packets($input: PacketsInput!, $pagination: PaginationInput) {
        packets(input: $input, pagination: $pagination) {
          totalCount
          edges {
            node {
              packet_size_bytes
              transmission_timestamp
              is_ipv4
              source_mac
              destination_mac
              destination_ip
              source_port
              destination_port
              protocol_name
              source_ip
            }
          }
          pageInfo {
            endCursor
            startCursor
            hasPreviousPage
            hasNextPage
          }
        }
      }
    `,
    variables: {
      input: {
        hostId: input.hostId,
        scanId: input.scanId,
      },
      pagination: input.pagination,
    },
  })

  const packetsByHost = data.packets.edges.map(edge => edge.node)

  return {
    packetsByHost,
    totalCount: data.packets.totalCount,
    pageInfo: data.packets.pageInfo,
  }
}

export { getHosts, getNetworkGraph, getPacketsFromScanId, getPacketsByHost }
