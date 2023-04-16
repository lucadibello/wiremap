import React from 'react'
import {
  Box,
  Heading,
  Flex,
  Stack,
  SimpleGrid,
  VStack,
  Grid,
  Center,
  Thead,
  TableCaption,
  GridItem,
  Table,
  Tbody,
  Td,
  Th,
  Tr,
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
  Cell,
  PieChart,
  Pie,
  RadialBarChart,
  RadialBar,
  Area,
  AreaChart,
} from 'recharts'
import Navbar from '@/components/navbar'
import initialNodes from '../components/nodegraph/InitialNodes'
import initialEdges from '../components/nodegraph/InitialEdges'

const NetworkHealthDashboard: React.FC = () => {
  const barData = [
    { ip: '192.168.0.1', packets: 100 },
    { ip: '192.168.0.2', packets: 200 },
    { ip: '192.168.0.3', packets: 150 },
  ]

  const histogramData = [
    { size: 50, frequency: 20 },
    { size: 100, frequency: 30 },
    { size: 150, frequency: 10 },
    { size: 200, frequency: 5 },
  ]

  const pieData = [
    { name: 'TCP', value: 400 },
    { name: 'UDP', value: 300 },
    { name: 'ICMP', value: 100 },
  ]

  const lineData = [
    { time: '00:00', packets: 100 },
    { time: '01:00', packets: 200 },
    { time: '02:00', packets: 300 },
    { time: '03:00', packets: 400 },
    { time: '04:00', packets: 500 },
  ]

  const stackedBarData = [
    { port: 80, source: 100, destination: 200 },
    { port: 443, source: 150, destination: 250 },
    { port: 8080, source: 200, destination: 300 },
  ]

  const numHostForEachScan = [
    { scan_id: '1', num_hosts: 10 },
    { scan_id: '2', num_hosts: 15 },
    { scan_id: '3', num_hosts: 8 },
    { scan_id: '4', num_hosts: 12 },
  ]

  const sizeFileForEachScan = [
    { time: '2022-01-01', size: 100 },
    { time: '2022-02-01', size: 120 },
    { time: '2022-03-01', size: 150 },
    { time: '2022-04-01', size: 200 },
  ]

  const percentageIPV4 = [
    { name: 'IPv4', value: 80, fill: '#8884d8' },
    { name: 'Non-IPv4', value: 20, fill: '#82ca9d' },
  ]

  const COLORS = ['#8884d8', '#82ca9d']

  // Updated data for new graphs
  const trafficData = [
    { time: '00:00', incoming: 100, outgoing: 150 },
    { time: '01:00', incoming: 200, outgoing: 250 },
    { time: '02:00', incoming: 300, outgoing: 350 },
    { time: '03:00', incoming: 400, outgoing: 450 },
    { time: '04:00', incoming: 500, outgoing: 550 },
  ]

  const topPortsData = [
    { port: '22', value: 100 },
    { port: '80', value: 150 },
    { port: '443', value: 200 },
    { port: '8080', value: 100 },
  ]

  const Card = ({ children }: { children: React.ReactNode }) => (
    <Center
      bg="gray.200"
      borderRadius="md"
      boxShadow="lg"
      p={4}
      m={2}
      width="100%"
      height="100%"
    >
      {children}
    </Center>
  )

  return (
    <Box height="100vh" width="100%" display="flex" flexDirection="column">
      <Navbar />
      <Box padding="20px">
        <Heading mb="20px">Network Health Dashboard</Heading>
        <Grid
          templateColumns={{ base: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }}
          gap={4}
        >
          {/* First chart */}
          <GridItem>
            <Card>
              <VStack>
                <Heading as="h3" size="md" mb={4}>
                  Numero totale di pacchetti trasmessi per ogni host:
                </Heading>
                {/* Primo grafico */}
                <Center flexDirection="column">
                  <ResponsiveContainer width={500} height={300}>
                    <BarChart data={barData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="ip" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="packets" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </Center>
              </VStack>
            </Card>
          </GridItem>
          {/* Secondo grafico */}
          <GridItem>
            <Card>
              <VStack>
                <Heading as="h3" size="md">
                  Distribuzione delle dimensioni dei pacchetti nella rete:
                </Heading>
                <Center flexDirection="column">
                  <ResponsiveContainer width={500} height={200}>
                    <BarChart data={histogramData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="size" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="frequency" fill="#82ca9d">
                        {histogramData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % 20]}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </Center>
              </VStack>
            </Card>
          </GridItem>
          {/* Terzo grafico */}
          <GridItem>
            <Card>
              <VStack>
                <Heading as="h3" size="md">
                  Distribuzione del protocollo utilizzato nella rete:
                </Heading>
                <Center flexDirection="column">
                  <ResponsiveContainer width={500} height={200}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="value"
                        nameKey="name"
                        fill="#8884d8"
                      />
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </Center>
              </VStack>
            </Card>
          </GridItem>
          {/* Quarto grafico */}
          <GridItem>
            <Card>
              <VStack>
                <Heading as="h3" size="md">
                  Numero di pacchetti trasmessi per intervallo di tempo:
                </Heading>
                <Center flexDirection="column">
                  <ResponsiveContainer width={500} height={200}>
                    <LineChart data={lineData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="packets"
                        stroke="#8884d8"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Center>
              </VStack>
            </Card>
          </GridItem>
          {/* Quinto grafico */}
          <GridItem>
            <Card>
              <VStack>
                <Heading as="h3" size="md">
                  Distribuzione delle porte sorgente e di destinazione
                  utilizzate nella rete:
                </Heading>
                <Center flexDirection="column">
                  <ResponsiveContainer width={500} height={200}>
                    <BarChart data={stackedBarData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="port" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="source" fill="#8884d8" />
                      <Bar dataKey="destination" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </Center>
              </VStack>
            </Card>
          </GridItem>
          {/* Sesto grafico */}
          <GridItem>
            <Card>
              <VStack>
                <Heading as="h3" size="md">
                  Numero di host scoperti per ogni scansione:
                </Heading>
                <Center flexDirection="column">
                  <ResponsiveContainer width={500} height={200}>
                    <BarChart
                      width={500}
                      height={300}
                      data={numHostForEachScan}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="scan_id" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="num_hosts" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </Center>
              </VStack>
            </Card>
          </GridItem>
          {/* Settimo grafico */}
          <GridItem>
            <Card>
              <VStack>
                <Heading as="h3" size="md">
                  Dimensione dei file per ogni scansione:
                </Heading>
                <Center flexDirection="column">
                  <ResponsiveContainer width={500} height={200}>
                    <LineChart
                      width={500}
                      height={300}
                      data={sizeFileForEachScan}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="size"
                        stroke="#8884d8"
                        activeDot={{ r: 8 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Center>
              </VStack>
            </Card>
          </GridItem>

          {/* Eighth chart */}
          <GridItem>
            <Card>
              <VStack>
                <Heading as="h3" size="md" mb={4}>
                  Percentuale di pacchetti IPv4:
                </Heading>
                <Center flexDirection="column">
                  <Heading as="h3" size="md">
                    Percentuale di pacchetti IPv4:
                  </Heading>
                  <ResponsiveContainer width={500} height={200}>
                    <RadialBarChart
                      width={200}
                      height={200}
                      innerRadius="60%"
                      outerRadius="80%"
                      data={percentageIPV4}
                    >
                      <RadialBar
                        startAngle={90}
                        endAngle={-270}
                        label={{ fill: '#666', position: 'insideStart' }}
                        background
                        dataKey="value"
                      />
                      <Legend
                        iconSize={10}
                        width={120}
                        height={140}
                        layout="vertical"
                        verticalAlign="middle"
                        align="right"
                      />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </Center>
              </VStack>
            </Card>
          </GridItem>
          {/* New ninth chart */}
          <GridItem>
            <Card>
              <VStack>
                <Heading as="h3" size="md" mb={4}>
                  Traffic Ingresso/Uscita per intervallo di tempo:
                </Heading>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={trafficData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="incoming"
                      stroke="#8884d8"
                      fillOpacity={0.1}
                      fill="#8884d8"
                    />
                    <Area
                      type="monotone"
                      dataKey="outgoing"
                      stroke="#82ca9d"
                      fillOpacity={0.1}
                      fill="#82ca9d"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </VStack>
            </Card>
          </GridItem>
          {/* New tenth chart */}
          <GridItem>
            <Card>
              <VStack>
                <Heading as="h3" size="md" mb={4}>
                  Top Ports Utilizzati:
                </Heading>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={topPortsData}
                      dataKey="value"
                      nameKey="port"
                      fill="#8884d8"
                      label
                    />
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </VStack>
            </Card>
          </GridItem>
          {/* New table */}
          <GridItem colSpan={2}>
            <Card>
              <VStack>
                <Heading as="h3" size="md" mb={4}>
                  Tabella pacchetti trasmessi per host:
                </Heading>
                <Table variant="simple">
                  <TableCaption>
                    Numero totale di pacchetti trasmessi per ogni host
                  </TableCaption>
                  <Thead>
                    <Tr>
                      <Th>IP</Th>
                      <Th isNumeric>Pacchetti</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {barData.map((entry, index) => (
                      <Tr key={`row-${index}`}>
                        <Td>{entry.ip}</Td>
                        <Td isNumeric>{entry.packets}</Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </VStack>
            </Card>
          </GridItem>
        </Grid>
      </Box>
    </Box>
  )
}

export default NetworkHealthDashboard
