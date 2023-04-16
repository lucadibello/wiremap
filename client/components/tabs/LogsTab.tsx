import React from 'react'
import { Table, Thead, Tbody, Tr, Th, Td, Box } from '@chakra-ui/react'

interface Log {
  id: number
  timestamp: string
  level: string
  message: string
}

// To replace this with real scan data
const logs: Log[] = [
  {
    id: 1,
    timestamp: '2023-03-28T12:34:56Z',
    level: 'INFO',
    message: 'Application started',
  },
  {
    id: 2,
    timestamp: '2023-03-28T12:35:00Z',
    level: 'WARNING',
    message: 'Missing configuration file',
  },
  {
    id: 3,
    timestamp: '2023-03-28T12:35:10Z',
    level: 'ERROR',
    message: 'Failed to connect to database',
  },
  {
    id: 4,
    timestamp: '2023-03-28T12:35:20Z',
    level: 'INFO',
    message: 'Application started',
  },
  {
    id: 5,
    timestamp: '2023-03-28T12:35:30Z',
    level: 'WARNING',
    message: 'Missing configuration file',
  },
  {
    id: 6,
    timestamp: '2023-03-28T12:35:40Z',
    level: 'ERROR',
    message: 'Failed to connect to database',
  },
  {
    id: 7,
    timestamp: '2023-03-28T12:35:50Z',

    level: 'INFO',
    message: 'Application started',
  },
  {
    id: 8,
    timestamp: '2023-03-28T12:36:00Z',
    level: 'WARNING',
    message: 'Missing configuration file',
  },
  {
    id: 9,
    timestamp: '2023-03-28T12:36:10Z',
    level: 'ERROR',
    message: 'Failed to connect to database',
  },
  {
    id: 10,
    timestamp: '2023-03-28T12:36:20Z',
    level: 'INFO',
    message: 'Application started',
  },
]

const LogsTab = () => {
  return (
    <Box width="100%" overflowX="auto">
      <Table variant="simple" minWidth="sm">
        <Thead>
          <Tr>
            <Th>ID</Th>
            <Th>Timestamp</Th>
            <Th>Level</Th>
            <Th>Message</Th>
          </Tr>
        </Thead>
        <Tbody>
          {logs.map(log => (
            <Tr key={log.id}>
              <Td>{log.id}</Td>
              <Td>{log.timestamp}</Td>
              <Td>{log.level}</Td>
              <Td>{log.message}</Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  )
}

export default LogsTab
