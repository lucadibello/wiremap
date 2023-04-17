import React from 'react'
import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Box,
  Heading,
  VStack,
} from '@chakra-ui/react'

interface Scan {
  id: number
  timestamp: string
  status: 'completed' | 'failed'
  details: string
}

// To replace this with real scan data
const scans: Scan[] = [
  {
    id: 1,
    timestamp: '2023-03-28T12:34:56Z',
    status: 'completed',
    details: 'No issues found',
  },
  {
    id: 2,
    timestamp: '2023-03-28T12:35:00Z',
    status: 'failed',
    details: 'Failed to connect to server',
  },
  {
    id: 3,
    timestamp: '2023-03-28T12:35:10Z',
    status: 'completed',
    details: '3 issues found',
  },
  {
    id: 4,
    timestamp: '2023-03-28T12:35:20Z',
    status: 'completed',
    details: 'No issues found',
  },
  {
    id: 5,
    timestamp: '2023-03-28T12:35:30Z',
    status: 'failed',
    details: 'Failed to connect to server',
  },
  {
    id: 6,
    timestamp: '2023-03-28T12:35:40Z',
    status: 'completed',
    details: '3 issues found',
  },
  {
    id: 7,
    timestamp: '2023-03-28T12:35:50Z',
    status: 'completed',
    details: 'No issues found',
  },
  {
    id: 8,
    timestamp: '2023-03-28T12:36:00Z',
    status: 'failed',
    details: 'Failed to connect to server',
  },
  {
    id: 9,
    timestamp: '2023-03-28T12:36:10Z',
    status: 'completed',
    details: '3 issues found',
  },
]

const HistoryTab: React.FC = () => {
  return (
    <VStack spacing={6} width="100%">
      <Heading as="h2" size="lg">
        Scan History
      </Heading>
      <Box width="100%" overflowX="auto">
        <Table variant="simple" minWidth="sm">
          <Thead>
            <Tr>
              <Th>ID</Th>
              <Th>Timestamp</Th>
              <Th>Status</Th>
              <Th>Details</Th>
            </Tr>
          </Thead>
          <Tbody>
            {scans.map(scan => (
              <Tr key={scan.id}>
                <Td>{scan.id}</Td>
                <Td>{scan.timestamp}</Td>
                <Td>{scan.status}</Td>
                <Td>{scan.details}</Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>
    </VStack>
  )
}

export default HistoryTab
