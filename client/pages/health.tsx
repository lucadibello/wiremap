import React from 'react'
import {
  Box,
  Heading,
  VStack,
  Grid,
  Center,
  GridItem,
  useBreakpointValue,
  useColorModeValue,
  Flex,
} from '@chakra-ui/react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts'
import { NextPageWithLayout } from './_app'
import Layout from '@/components/layouts/Layout'
import InitialPackets from '@/components/nodegraph/initial-packets'

export interface Packet {
  created_at: string
  destination_ip: string
  destination_mac: string
  destination_port: number
  is_ipv4: boolean
  packet_size_bytes: number
  protocol_name: string
  scan_id: string
  source_ip: string
  source_mac: string
  source_port: number
  transmission_timestamp: string
  _id: string
  _index: string
  _score: null
}

const HealthPage: NextPageWithLayout = () => {
  // Helper functions for data processing
  const groupBy = (array: any[], key: string) =>
    array.reduce((result, currentItem) => {
      ;(result[currentItem[key]] = result[currentItem[key]] || []).push(
        currentItem
      )
      return result
    }, {})

  const aggregateBy = (
    array: any[],
    key: string,
    aggregator: (values: any[]) => any
  ) => {
    return array.map(item => ({
      ...item,
      [key]: aggregator(item[key]),
    }))
  }

  const sum = (values: number[]) =>
    values.reduce((total, value) => total + value, 0)

  // Group packets by protocol_name and count occurrences
  const packetsByProtocol = Object.entries(
    groupBy(InitialPackets, 'protocol_name')
  ).map(([key, value]) => ({
    protocol: key,
    count: (value as Packet[]).length,
  }))

  // Group packets by source_ip and calculate the total packet_size_bytes for each group
  const packetsBySourceIP = Object.entries(
    groupBy(InitialPackets, 'source_ip')
  ).map(([key, value]) => ({
    source_ip: key,
    total_packet_size: sum(
      (value as Packet[]).map((item: Packet) => item.packet_size_bytes)
    ),
  }))

  const packetsByDestinationPort = Object.entries(
    groupBy(InitialPackets, 'destination_port')
  ).map(([key, value]) => ({
    destination_port: key,
    count: (value as Packet[]).length,
  }))

  const packetsByDestinationIP = Object.entries(
    groupBy(InitialPackets, 'destination_ip')
  ).map(([key, value]) => ({
    destination_ip: key,
    count: (value as Packet[]).length,
  }))

  const packetsBySourceMAC = Object.entries(
    groupBy(InitialPackets, 'source_mac')
  ).map(([key, value]) => ({
    source_mac: key,
    count: (value as Packet[]).length,
  }))

  const packetsByDestinationMAC = Object.entries(
    groupBy(InitialPackets, 'destination_mac')
  ).map(([key, value]) => ({
    destination_mac: key,
    count: (value as Packet[]).length,
  }))

  // 1. Packet Count by Protocol and IP version (IPv4 and IPv6)
  const packetsByProtocolAndIPVersion = InitialPackets.reduce(
    (result: Record<string, number>, InitialPackets) => {
      const key = `${InitialPackets.protocol_name}-${
        InitialPackets.is_ipv4 ? 'IPv4' : 'IPv6'
      }`
      result[key] = (result[key] || 0) + 1
      return result
    },
    {}
  )

  const packetsByProtocolAndIPVersionData = Object.entries(
    packetsByProtocolAndIPVersion
  ).map(([key, value]) => ({
    key,
    count: value,
  }))

  // 2. Packet Count by Transmission Timestamp (Timeline)
  const packetsByTimestamp = groupBy(InitialPackets, 'transmission_timestamp')
  const packetsByTimestampData = Object.entries(packetsByTimestamp).map(
    ([key, value]) => ({
      timestamp: key,
      count: (value as Packet[]).length,
    })
  )

  // 3. Top 5 Source IPs by Packet Count
  const top5SourceIPs = packetsBySourceIP
    .sort((a, b) => b.total_packet_size - a.total_packet_size)
    .slice(0, 5)

  // 4. Top 5 Destination IPs by Packet Count
  const top5DestinationIPs = packetsByDestinationIP
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)

  // Example datasets created from the packet data
  const exampleData1 = packetsByProtocol
  const exampleData2 = packetsBySourceIP

  return (
    <Box
      height="100vh"
      width="100%"
      display="flex"
      flexDirection="column"
      overflowX="scroll"
    >
      <Box>
        <Heading mb="20px">Network Health Dashboard</Heading>
        <Flex
          flexDirection={{
            base: 'column',
            md: 'row',
            lg: 'row',
            xl: 'row',
          }}
          flexWrap="wrap"
          justifyContent="center"
          alignItems="center"
        >
          {/* First chart */}
          <Flex
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            m={4}
            minWidth={{
              base: '100%',
              sm: '100%',
              md: '48%',
              lg: '32%',
              xl: '24%',
            }}
          >
            <VStack>
              <Heading as="h3" size="md">
                Packets by Protocol:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={400} height={200}>
                  <BarChart data={exampleData1}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="protocol" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </Center>
            </VStack>
          </Flex>

          {/* Secondo grafico */}
          <Flex
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            m={4}
            minWidth={{
              base: '100%',
              sm: '100%',
              md: '48%',
              lg: '32%',
              xl: '24%',
            }}
          >
            <VStack>
              <Heading as="h3" size="md">
                Packet Size by Source IP:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={400} height={200}>
                  <LineChart data={exampleData2}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="source_ip" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="total_packet_size"
                      stroke="#8884d8"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Center>
            </VStack>
          </Flex>

          {/* Terzo grafico */}
          <Flex
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            m={4}
            minWidth={{
              base: '100%',
              sm: '100%',
              md: '48%',
              lg: '32%',
              xl: '24%',
            }}
          >
            <VStack>
              <Heading as="h3" size="md">
                Packet Size Distribution:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={400} height={200}>
                  <BarChart data={InitialPackets}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="_id" hide />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="packet_size_bytes" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </Center>
            </VStack>
          </Flex>

          {/* Quarto grafico */}
          <Flex
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            m={4}
            minWidth={{
              base: '100%',
              sm: '100%',
              md: '48%',
              lg: '32%',
              xl: '24%',
            }}
          >
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by Source Port:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={400} height={200}>
                  <BarChart data={groupBy(InitialPackets, 'source_port')}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="source_port" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#ffc658" />
                  </BarChart>
                </ResponsiveContainer>
              </Center>
            </VStack>
          </Flex>

          {/* Quinto grafico */}
          <Flex
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            m={4}
            minWidth={{
              base: '100%',
              sm: '100%',
              md: '48%',
              lg: '32%',
              xl: '24%',
            }}
          >
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by Destination Port:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={400} height={200}>
                  <BarChart data={packetsByDestinationPort}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="destination_port" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#c658fc" />
                  </BarChart>
                </ResponsiveContainer>
              </Center>
            </VStack>
          </Flex>
          {/* Sesto grafico */}
          <Flex
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            m={4}
            minWidth={{
              base: '100%',
              sm: '100%',
              md: '48%',
              lg: '32%',
              xl: '24%',
            }}
          >
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by Destination IP:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={400} height={200}>
                  <BarChart data={packetsByDestinationIP}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="destination_ip" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#fc8e58" />
                  </BarChart>
                </ResponsiveContainer>
              </Center>
            </VStack>
          </Flex>

          {/* Settimo grafico */}
          <Flex
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            m={4}
            minWidth={{
              base: '100%',
              sm: '100%',
              md: '48%',
              lg: '32%',
              xl: '24%',
            }}
          >
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by Source MAC Address:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={400} height={200}>
                  <BarChart data={packetsBySourceMAC}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="source_mac" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#fc5a58" />
                  </BarChart>
                </ResponsiveContainer>
              </Center>
            </VStack>
          </Flex>

          {/* Eighth chart */}
          <Flex
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            m={4}
            minWidth={{
              base: '100%',
              sm: '100%',
              md: '48%',
              lg: '32%',
              xl: '24%',
            }}
          >
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by Destination MAC Address:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={400} height={200}>
                  <BarChart data={packetsByDestinationMAC}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="destination_mac" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#56fc58" />
                  </BarChart>
                </ResponsiveContainer>
              </Center>
            </VStack>
          </Flex>

          {/* New ninth chart */}
          <Flex
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            m={4}
            minWidth={{
              base: '100%',
              sm: '100%',
              md: '48%',
              lg: '32%',
              xl: '24%',
            }}
          >
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by Protocol and IP version:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={400} height={200}>
                  <BarChart data={packetsByProtocolAndIPVersionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="key" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#3182CE" />
                  </BarChart>
                </ResponsiveContainer>
              </Center>
            </VStack>
          </Flex>

          {/* New tenth chart */}
          <Flex
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            m={4}
            minWidth={{
              base: '100%',
              sm: '100%',
              md: '48%',
              lg: '32%',
              xl: '24%',
            }}
          >
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by Transmission Timestamp:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={400} height={200}>
                  <LineChart data={packetsByTimestampData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="timestamp" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="count" stroke="#E53E3E" />
                  </LineChart>
                </ResponsiveContainer>
              </Center>
            </VStack>
          </Flex>

          <Flex
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            m={4}
            minWidth={{
              base: '100%',
              sm: '100%',
              md: '48%',
              lg: '32%',
              xl: '24%',
            }}
          >
            <VStack>
              <Heading as="h3" size="md">
                Top 5 Source IPs by Packet Count:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={400} height={200}>
                  <BarChart data={top5SourceIPs}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="source_ip" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#48BB78" />
                  </BarChart>
                </ResponsiveContainer>
              </Center>
            </VStack>
          </Flex>

          <Flex
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            m={4}
            minWidth={{
              base: '100%',
              sm: '100%',
              md: '48%',
              lg: '32%',
              xl: '24%',
            }}
          >
            <VStack>
              <Heading as="h3" size="md">
                Top 5 Destination IPs by Packet Count:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={400} height={200}>
                  <BarChart data={top5DestinationIPs}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="destination_ip" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#9F7AEA" />
                  </BarChart>
                </ResponsiveContainer>
              </Center>
            </VStack>
          </Flex>
        </Flex>
      </Box>
    </Box>
  )
}

HealthPage.getLayout = page => <Layout>{page}</Layout>

export default HealthPage
