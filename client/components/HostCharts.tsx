import {
  Box,
  Button,
  Center,
  Grid,
  Heading,
  Link,
  Spacer,
  VStack,
} from '@chakra-ui/react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
  YAxis,
  Scatter,
  ScatterChart,
  ResponsiveContainer,
  Line,
  LineChart,
} from 'recharts'
import { Host } from '@/service/host/service'
import HostTimeline from './nodegraph/HostTimeline'

const HostCharts = ({
  scanHosts,
  packetsData,
  scanId,
}: {
  scanHosts: Host[]
  scanId: number | undefined
  packetsData: any
  onUpdateTimeline: (data: any) => void
}) => {
  const ipv4Count = scanHosts.filter(host => host.isIpv4).length
  const ipv6Count = scanHosts.length - ipv4Count
  const ipAndMac = scanHosts.map(host => ({
    ip: host.ip,
    mac: host.mac,
    packetsSent: host.packetsSent,
  }))

  interface BinnedPackets {
    [key: number]: number
  }

  const packetsSentBinned = scanHosts.reduce<BinnedPackets>((bins, host) => {
    const bin = Math.floor(host.packetsSent / 1000)
    bins[bin] = (bins[bin] || 0) + 1
    return bins
  }, {})

  const packetsSentData = Object.entries(packetsSentBinned).map(
    ([key, value]) => ({
      bin: `${+key * 1000}-${(+key + 1) * 1000 - 1}`,
      count: value,
    })
  )

  // 1. IPv4 vs IPv6 distribution
  const ipVersionData = scanHosts.reduce(
    (count, host) => {
      if (host.isIpv4) {
        count.IPv4 += 1
      } else {
        count.IPv6 += 1
      }
      return count
    },
    { IPv4: 0, IPv6: 0 }
  )

  // 2. Host count by IP version
  const ipVersionBarData = [
    { name: 'IPv4', count: ipVersionData.IPv4 },
    { name: 'IPv6', count: ipVersionData.IPv6 },
  ]

  // 4. Packets Sent vs. IP
  const packetsSentVsIpData = scanHosts.map(host => ({
    ip: host.ip,
    packetsSent: host.packetsSent,
  }))

  // 5. Total Packets Sent by IP version
  const totalPacketsByIPVersionData = scanHosts.reduce(
    (count, host) => {
      if (host.isIpv4) {
        count.IPv4 += host.packetsSent
      } else {
        count.IPv6 += host.packetsSent
      }
      return count
    },
    { IPv4: 0, IPv6: 0 }
  )

  const totalPacketsByIPVersionBarData = [
    { name: 'IPv4', count: totalPacketsByIPVersionData.IPv4 },
    { name: 'IPv6', count: totalPacketsByIPVersionData.IPv6 },
  ]

  // 7. Top 10 Hosts by Packets Sent
  const top10HostsByPacketsSent = [...scanHosts]
    .sort((a, b) => b.packetsSent - a.packetsSent)
    .slice(0, 10)
    .map(host => ({
      ip: host.ip,
      packetsSent: host.packetsSent,
    }))

  // 8. Packets Sent Distribution by IP version
  const packetsSentByIPVersion = scanHosts.reduce(
    (acc, host) => {
      if (host.isIpv4) {
        acc.IPv4 += host.packetsSent
      } else {
        acc.IPv6 += host.packetsSent
      }
      return acc
    },
    { IPv4: 0, IPv6: 0 }
  )

  const packetsSentByIPVersionData = [
    { name: 'IPv4', packetsSent: packetsSentByIPVersion.IPv4 },
    { name: 'IPv6', packetsSent: packetsSentByIPVersion.IPv6 },
  ]

  // Top 5 MAC addresses that sent the most packets
  const topMacByPacketsSent = [...scanHosts]
    .sort((a, b) => b.packetsSent - a.packetsSent)
    .slice(0, 5)
    .map(host => ({ mac: host.mac, packetsSent: host.packetsSent }))

  // Packets Sent per Host (Line Chart)
  const packetsSentPerHostData = scanHosts.map(host => ({
    ip: host.ip,
    packetsSent: host.packetsSent,
  }))

  // MAC Addresses vs. IP Addresses (Scatter Chart)
  const macVsIpData = scanHosts.map(host => ({
    ip: host.ip,
    mac: host.mac,
  }))

  return (
    <VStack spacing={8}>
      <Box overflowX="scroll" display="flex" width="100%">
        <HostTimeline packetsData={packetsData} />
      </Box>

      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Heading as="h2" size="lg">
          Network Statistics
        </Heading>
      </Box>

      <Box overflowX="scroll" display="flex" width="100%">
        <Grid templateColumns="repeat(3, 1fr)" gap={4}>
          {/* Packet count by IPv4 and IPv6 */}
          <Box>
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by IPv4 and IPv6:
              </Heading>
              <Center flexDirection="column">
                <PieChart id="unique-id" width={400} height={300}>
                  <Pie
                    data={[
                      { name: 'IPv4', value: ipv4Count },
                      { name: 'IPv6', value: ipv6Count },
                    ]}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                  />
                  <Tooltip />
                  <Legend />
                </PieChart>
              </Center>
            </VStack>
          </Box>

          {/* Packet count by IP and MAC address combined */}
          <VStack>
            <Heading as="h3" size="md">
              Packet Count by IP and MAC Address:
            </Heading>
            <Center flexDirection="column">
              <BarChart
                id="unique-id"
                width={600}
                height={300}
                data={ipAndMac}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="ip" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="packetsSent" name="Packets Sent" fill="#8884d8" />
              </BarChart>
            </Center>
          </VStack>

          {/* Packets sent distribution */}
          <VStack>
            <Heading as="h3" size="md">
              Packets Sent Distribution:
            </Heading>
            <Center flexDirection="column">
              <BarChart
                id="unique-id"
                width={600}
                height={300}
                data={packetsSentData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="bin" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" name="Host Count" fill="#82ca9d" />
              </BarChart>
            </Center>
          </VStack>
        </Grid>
      </Box>
      <Box overflowX="scroll" display="flex" width="100%">
        {/* New graph 2: Host count by IP version */}
        <VStack>
          <Heading as="h3" size="md">
            Host count by IP version:
          </Heading>
          <Center flexDirection="column">
            <ResponsiveContainer
              width="100%"
              height="100%"
              minWidth={300}
              minHeight={200}
            >
              <BarChart id="unique-id" data={ipVersionBarData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </Center>
        </VStack>

        {/* New graph 5: Total Packets Sent by IP version */}
        <VStack>
          <Heading as="h3" size="md">
            Packets Sent by IP version:
          </Heading>
          <Center flexDirection="column">
            <ResponsiveContainer
              width="100%"
              height="100%"
              minWidth={300}
              minHeight={200}
            >
              <BarChart id="unique-id" data={totalPacketsByIPVersionBarData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </Center>
        </VStack>

        {/* New graph 7: Top 10 Hosts by Packets Sent */}
        <VStack>
          <Heading as="h3" size="md">
            Top 10 Hosts by Packets Sent:
          </Heading>
          <Center flexDirection="column">
            <ResponsiveContainer
              width="100%"
              height="100%"
              minWidth={500}
              minHeight={200}
            >
              <BarChart id="unique-id" data={top10HostsByPacketsSent}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="ip" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="packetsSent" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </Center>
        </VStack>

        {/* New graph 8: Packets Sent Distribution by IP version */}
        <VStack>
          <Heading as="h3" size="md">
            Packets Sent Distribution by IP version:
          </Heading>
          <Center flexDirection="column">
            <ResponsiveContainer
              width="100%"
              height="100%"
              minWidth={500}
              minHeight={200}
            >
              <BarChart id="unique-id" data={packetsSentByIPVersionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="packetsSent" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </Center>
        </VStack>

        {/* New graph 8: Top 5 MAC addresses that sent the most packets */}
        <VStack>
          <Heading as="h3" size="md">
            Top 5 MAC Addresses by Packets Sent:
          </Heading>
          <Center flexDirection="column">
            <ResponsiveContainer
              width="100%"
              height="100%"
              minWidth={500}
              minHeight={200}
            >
              <BarChart id="unique-id" data={topMacByPacketsSent}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mac" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="packetsSent" name="Packets Sent" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </Center>
        </VStack>
      </Box>

      <Box overflowX="scroll" display="flex" width="100%">
        {/* New graph 4: Packets Sent vs. IP */}
        <VStack>
          <Heading as="h3" size="md">
            Packets Sent vs. IP:
          </Heading>
          <Center flexDirection="column">
            <ResponsiveContainer
              width="100%"
              height="100%"
              minWidth={500}
              minHeight={200}
            >
              <ScatterChart id="unique-id">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="ip"
                  type="category"
                  allowDuplicatedCategory={false}
                />
                <YAxis dataKey="packetsSent" type="number" />
                <Tooltip />
                <Legend />
                <Scatter data={packetsSentVsIpData} fill="#8884d8" />
              </ScatterChart>
            </ResponsiveContainer>
          </Center>
        </VStack>

        {/* Packets Sent per Host (Line Chart) */}
        <VStack>
          <Heading as="h3" size="md">
            Packets Sent per Host:
          </Heading>
          <Center flexDirection="column">
            <ResponsiveContainer
              width="100%"
              height="100%"
              minWidth={500}
              minHeight={200}
            >
              <LineChart id="unique-id" data={packetsSentPerHostData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="ip" />
                <YAxis dataKey="packetsSent" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="packetsSent"
                  stroke="#8884d8"
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Center>
        </VStack>

        {/* New graph 2: MAC Addresses vs. IP Addresses (Scatter Chart) */}
        <VStack>
          <Heading as="h3" size="md">
            MAC Addresses vs. IP Addresses:
          </Heading>
          <Center flexDirection="column">
            <ResponsiveContainer
              width="100%"
              height="100%"
              minWidth={500}
              minHeight={200}
            >
              <ScatterChart id="unique-id">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="ip"
                  type="category"
                  allowDuplicatedCategory={false}
                />
                <YAxis
                  dataKey="mac"
                  type="category"
                  allowDuplicatedCategory={false}
                />
                <Tooltip />
                <Legend />
                <Scatter data={macVsIpData} fill="#82ca9d" />
              </ScatterChart>
            </ResponsiveContainer>
          </Center>
        </VStack>
      </Box>
    </VStack>
  )
}

export default HostCharts
