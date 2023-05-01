import { Box, Center, Grid, Heading, VStack } from '@chakra-ui/react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import PacketTimeline from './nodegraph/PacketTimeline'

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

interface PacketGraphsProps {
  packets: Packet[]
}

const PacketGraphs: React.FC<PacketGraphsProps> = ({ packets }) => {
  // Process packet data to create datasets for the graphs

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
    groupBy(packets, 'protocol_name')
  ).map(([key, value]) => ({
    protocol: key,
    count: (value as Packet[]).length,
  }))

  // Group packets by source_ip and calculate the total packet_size_bytes for each group
  const packetsBySourceIP = Object.entries(groupBy(packets, 'source_ip')).map(
    ([key, value]) => ({
      source_ip: key,
      total_packet_size: sum(
        (value as Packet[]).map((item: Packet) => item.packet_size_bytes)
      ),
    })
  )

  const packetsByDestinationPort = Object.entries(
    groupBy(packets, 'destination_port')
  ).map(([key, value]) => ({
    destination_port: key,
    count: (value as Packet[]).length,
  }))

  const packetsByDestinationIP = Object.entries(
    groupBy(packets, 'destination_ip')
  ).map(([key, value]) => ({
    destination_ip: key,
    count: (value as Packet[]).length,
  }))

  const packetsBySourceMAC = Object.entries(groupBy(packets, 'source_mac')).map(
    ([key, value]) => ({
      source_mac: key,
      count: (value as Packet[]).length,
    })
  )

  const packetsByDestinationMAC = Object.entries(
    groupBy(packets, 'destination_mac')
  ).map(([key, value]) => ({
    destination_mac: key,
    count: (value as Packet[]).length,
  }))

  // 1. Packet Count by Protocol and IP version (IPv4 and IPv6)
  const packetsByProtocolAndIPVersion = packets.reduce(
    (result: Record<string, number>, packet) => {
      const key = `${packet.protocol_name}-${packet.is_ipv4 ? 'IPv4' : 'IPv6'}`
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
  const packetsByTimestamp = groupBy(packets, 'transmission_timestamp')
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
    <VStack spacing={8}>
      <Box overflowX="scroll" display="flex" width="100%">
        <PacketTimeline packets={packets} />
      </Box>
      <Grid templateRows="repeat(2, 1fr)" gap={4}>
        <Box overflowX="scroll" display="flex" width="100%">
          {/* Example graph 1 */}
          <Box>
            <VStack>
              <Heading as="h3" size="md">
                Packets by Protocol:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={500} height={200}>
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
          </Box>

          {/* Example graph 2 */}
          <Box>
            <VStack>
              <Heading as="h3" size="md">
                Packet Size by Source IP:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={500} height={200}>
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
          </Box>

          {/* Example graph 3: Packet Size Distribution */}
          <Box>
            <VStack>
              <Heading as="h3" size="md">
                Packet Size Distribution:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={500} height={200}>
                  <BarChart data={packets}>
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
          </Box>

          {/* Example graph 4: Packet Count by Source Port */}
          <Box>
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by Source Port:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={500} height={200}>
                  <BarChart data={groupBy(packets, 'source_port')}>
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
          </Box>
        </Box>

        <Box overflowX="scroll" display="flex" width="100%">
          {/* Example graph 5: Packet Count by Destination Port */}
          <Box>
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by Destination Port:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={500} height={200}>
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
          </Box>

          {/* Example graph 6: Packet Count by Destination IP */}
          <Box>
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by Destination IP:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={500} height={200}>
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
          </Box>

          {/* Example graph 7: Packet Count by Source MAC Address */}
          <Box>
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by Source MAC Address:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={500} height={200}>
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
          </Box>

          {/* Example graph 8: Packet Count by Destination MAC Address */}
          <Box>
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by Destination MAC Address:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={500} height={200}>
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
          </Box>
        </Box>

        <Box overflowX="scroll" display="flex" width="100%">
          <Box>
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by Protocol and IP version:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={500} height={200}>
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
          </Box>

          {/* New Graph 9: Packet Count by Transmission Timestamp (Timeline) */}
          <Box>
            <VStack>
              <Heading as="h3" size="md">
                Packet Count by Transmission Timestamp:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={500} height={200}>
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
          </Box>

          {/* New Graph 10: Top 5 Source IPs by Packet Count */}
          <Box>
            <VStack>
              <Heading as="h3" size="md">
                Top 5 Source IPs by Packet Count:
              </Heading>
              <Center flexDirection="column">
                {' '}
                <ResponsiveContainer width={500} height={200}>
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
          </Box>

          {/* New Graph 11: Top 5 Destination IPs by Packet Count */}
          <Box>
            <VStack>
              <Heading as="h3" size="md">
                Top 5 Destination IPs by Packet Count:
              </Heading>
              <Center flexDirection="column">
                <ResponsiveContainer width={500} height={200}>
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
          </Box>
        </Box>
      </Grid>
    </VStack>
  )
}

export default PacketGraphs

// import React from 'react'
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
//   Cell,
//   PieChart,
//   Pie,
//   Line,
//   LineChart,
//   RadialBar,
//   RadialBarChart,
// } from 'recharts'
// import '@/styles/DashboardCharts.module.css'
// import { Box, Center, Grid, Heading, VStack } from '@chakra-ui/react'
// import PacketTimeline from './nodegraph/PacketTimeline'
// import InitialPackets from '@/components/nodegraph/initial-packets'

// // Mock data per il grafico a barre e l'istogramma
// const barData = [
//   { ip: '192.168.0.1', packets: 100 },
//   { ip: '192.168.0.2', packets: 200 },
//   { ip: '192.168.0.3', packets: 150 },
// ]

// const histogramData = [
//   { size: 50, frequency: 20 },
//   { size: 100, frequency: 30 },
//   { size: 150, frequency: 10 },
//   { size: 200, frequency: 5 },
// ]

// const pieData = [
//   { name: 'TCP', value: 400 },
//   { name: 'UDP', value: 300 },
//   { name: 'ICMP', value: 100 },
// ]

// const lineData = [
//   { time: '00:00', packets: 100 },
//   { time: '01:00', packets: 200 },
//   { time: '02:00', packets: 300 },
//   { time: '03:00', packets: 400 },
//   { time: '04:00', packets: 500 },
// ]

// const stackedBarData = [
//   { port: 80, source: 100, destination: 200 },
//   { port: 443, source: 150, destination: 250 },
//   { port: 8080, source: 200, destination: 300 },
// ]

// const numHostForEachScan = [
//   { scan_id: '1', num_hosts: 10 },
//   { scan_id: '2', num_hosts: 15 },
//   { scan_id: '3', num_hosts: 8 },
//   { scan_id: '4', num_hosts: 12 },
// ]

// const sizeFileForEachScan = [
//   { time: '2022-01-01', size: 100 },
//   { time: '2022-02-01', size: 120 },
//   { time: '2022-03-01', size: 150 },
//   { time: '2022-04-01', size: 200 },
// ]

// const percentageIPV4 = [
//   { name: 'IPv4', value: 80, fill: '#8884d8' },
//   { name: 'Non-IPv4', value: 20, fill: '#82ca9d' },
// ]

// const COLORS = ['#8884d8', '#82ca9d']

// const Card = ({ children }: { children: React.ReactNode }) => (
//   <Center
//     bg="gray.200"
//     borderRadius="md"
//     boxShadow="lg"
//     p={4}
//     m={2}
//     width="100%"
//     height="100%"
//   >
//     {children}
//   </Center>
// )

// // const DashboardCharts = () => {
// //   return (
// //     <>
// //       <PacketTimeline packets={InitialHosts} />
// //     </>
// //   )
// // }

// const DashboardCharts = () => {
//   return (
//     <VStack spacing={8}>
//       <Grid templateRows="repeat(2, 1fr)" gap={4}>
//         <Box overflowX="scroll" display="flex" width="100%">
//           <PacketTimeline packets={InitialPackets} />
//         </Box>
//         <Box overflowX="scroll" display="flex" width="100%">
//           {/* Primo grafico */}
//           <Card>
//             <VStack>
//               <Heading as="h3" size="md">
//                 Numero totale di pacchetti trasmessi per ogni host:
//               </Heading>
//               {/* Primo grafico */}
//               <Center flexDirection="column">
//                 <ResponsiveContainer width={500} height={200}>
//                   <BarChart data={barData}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="ip" />
//                     <YAxis />
//                     <Tooltip />
//                     <Legend />
//                     <Bar dataKey="packets" fill="#8884d8" />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </Center>
//             </VStack>
//           </Card>

//           {/* Secondo grafico */}
//           <Card>
//             <VStack>
//               <Heading as="h3" size="md">
//                 Distribuzione delle dimensioni dei pacchetti nella rete:
//               </Heading>
//               <Center flexDirection="column">
//                 <ResponsiveContainer width={500} height={200}>
//                   <BarChart data={histogramData}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="size" />
//                     <YAxis />
//                     <Tooltip />
//                     <Legend />
//                     <Bar dataKey="frequency" fill="#82ca9d">
//                       {histogramData.map((entry, index) => (
//                         <Cell key={`cell-${index}`} fill={COLORS[index % 20]} />
//                       ))}
//                     </Bar>
//                   </BarChart>
//                 </ResponsiveContainer>
//               </Center>
//             </VStack>
//           </Card>

//           {/* Terzo grafico */}
//           <Card>
//             <VStack>
//               <Heading as="h3" size="md">
//                 Distribuzione del protocollo utilizzato nella rete:
//               </Heading>
//               <Center flexDirection="column">
//                 <ResponsiveContainer width={500} height={200}>
//                   <PieChart>
//                     <Pie
//                       data={pieData}
//                       dataKey="value"
//                       nameKey="name"
//                       fill="#8884d8"
//                     />
//                     <Tooltip />
//                     <Legend />
//                   </PieChart>
//                 </ResponsiveContainer>
//               </Center>
//             </VStack>
//           </Card>

//           {/* Quarto grafico */}
//           <Card>
//             <VStack>
//               <Heading as="h3" size="md">
//                 Numero di pacchetti trasmessi per intervallo di tempo:
//               </Heading>
//               <Center flexDirection="column">
//                 <ResponsiveContainer width={500} height={200}>
//                   <LineChart data={lineData}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="time" />
//                     <YAxis />
//                     <Tooltip />
//                     <Legend />
//                     <Line type="monotone" dataKey="packets" stroke="#8884d8" />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </Center>
//             </VStack>
//           </Card>
//         </Box>

//         <Box overflowX="scroll" display="flex" width="100%">
//           {/* Quinto grafico */}
//           <Card>
//             <VStack>
//               <Heading as="h3" size="md">
//                 Distribuzione delle porte sorgente e di destinazione utilizzate
//                 nella rete:
//               </Heading>
//               <Center flexDirection="column">
//                 <ResponsiveContainer width={500} height={200}>
//                   <BarChart data={stackedBarData}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="port" />
//                     <YAxis />
//                     <Tooltip />
//                     <Legend />
//                     <Bar dataKey="source" fill="#8884d8" />
//                     <Bar dataKey="destination" fill="#82ca9d" />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </Center>
//             </VStack>
//           </Card>

//           {/* Sesto grafico */}
//           <Card>
//             <VStack>
//               <Heading as="h3" size="md">
//                 Numero di host scoperti per ogni scansione:
//               </Heading>
//               <Center flexDirection="column">
//                 <ResponsiveContainer width={500} height={200}>
//                   <BarChart
//                     width={500}
//                     height={300}
//                     data={numHostForEachScan}
//                     margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
//                   >
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="scan_id" />
//                     <YAxis />
//                     <Tooltip />
//                     <Legend />
//                     <Bar dataKey="num_hosts" fill="#8884d8" />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </Center>
//             </VStack>
//           </Card>

//           {/* Settimo grafico */}
//           <Card>
//             <VStack>
//               <Heading as="h3" size="md">
//                 Dimensione dei file per ogni scansione:
//               </Heading>
//               <Center flexDirection="column">
//                 <ResponsiveContainer width={500} height={200}>
//                   <LineChart
//                     width={500}
//                     height={300}
//                     data={sizeFileForEachScan}
//                     margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
//                   >
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="time" />
//                     <YAxis />
//                     <Tooltip />
//                     <Legend />
//                     <Line
//                       type="monotone"
//                       dataKey="size"
//                       stroke="#8884d8"
//                       activeDot={{ r: 8 }}
//                     />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </Center>
//             </VStack>
//           </Card>

//           {/* Ottavo grafico */}
//           <Card>
//             <VStack>
//               <Heading as="h3" size="md" mb={4}>
//                 Percentuale di pacchetti IPv4:
//               </Heading>
//               <Center flexDirection="column">
//                 <Heading as="h3" size="md">
//                   Percentuale di pacchetti IPv4:
//                 </Heading>
//                 <ResponsiveContainer width={500} height={200}>
//                   <RadialBarChart
//                     width={200}
//                     height={200}
//                     innerRadius="60%"
//                     outerRadius="80%"
//                     data={percentageIPV4}
//                   >
//                     <RadialBar
//                       startAngle={90}
//                       endAngle={-270}
//                       label={{ fill: '#666', position: 'insideStart' }}
//                       background
//                       dataKey="value"
//                     />
//                     <Legend
//                       iconSize={10}
//                       width={120}
//                       height={140}
//                       layout="vertical"
//                       verticalAlign="middle"
//                       align="right"
//                     />
//                   </RadialBarChart>
//                 </ResponsiveContainer>
//               </Center>
//             </VStack>
//           </Card>
//         </Box>
//       </Grid>
//     </VStack>
//   )
// }

// export default DashboardCharts
