import React, { useEffect, useState } from 'react'
import {
  Box,
  VStack,
  Heading,
  Text,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  IconButton,
  Tooltip,
  Flex,
  useBreakpointValue,
  Button,
} from '@chakra-ui/react'
import { ViewIcon } from '@chakra-ui/icons'
import { NextPageWithLayout } from '../_app'
import Layout from '@/components/layouts/Layout'
import { getScans } from '@/service/scan/scan-service'
import { Scan } from '@/service/scan/service'
import { getHostsJSON } from '@/lib/getHostsJSON'
import { useRouter } from 'next/router'

const ScansPage: NextPageWithLayout = () => {
  const [scans, setScans] = useState<Scan[]>([])

  useEffect(() => {
    getScans()
      .then(scans => setScans(scans))
      .catch(error => console.error(error))
  }, [])

  const displayTable = useBreakpointValue({ base: false, md: true })

  const router = useRouter()

  // const [hostsJSON, setHostsJSON] = useState<string>('')

  // useEffect(() => {
  //   const fetchHostsJSON = async () => {
  //     const hostsDataJSON = await getHostsJSON()
  //     setHostsJSON(hostsDataJSON)
  //   }

  //   fetchHostsJSON()
  // }, [])

  // return (
  //   <div>
  //     <h1>Hosts JSON</h1>
  //     <pre>{hostsJSON}</pre>
  //   </div>
  // )

  return (
    <VStack spacing={6} align="stretch">
      <Heading as="h1" size="lg">
        Scans
      </Heading>
      <Text>Upload a new pcap file here!</Text>
      <Button
        colorScheme="teal"
        onClick={() => {
          router.push('/scans/new')
        }}
      >
        New Scan
      </Button>

      {displayTable ? (
        <Table variant="simple" size="md">
          <Thead>
            <Tr>
              <Th fontWeight="bold">N° Scan</Th>
              <Th fontWeight="bold">Filename</Th>
              <Th fontWeight="bold">File Size</Th>
              <Th fontWeight="bold">Total Hosts</Th>
              <Th fontWeight="bold">Total Packets</Th>
              <Th fontWeight="bold">Created At</Th>
              <Th fontWeight="bold">Updated At</Th>
              <Th fontWeight="bold">Actions</Th>
            </Tr>
          </Thead>
          <Tbody>
            {scans.map(scan => (
              <Tr key={scan.id}>
                <Td>
                  <Badge colorScheme="teal" fontSize="md">
                    {scan.id}
                  </Badge>
                </Td>
                <Td>{scan.filename}</Td>
                <Td>{scan.fileSize} bytes</Td>
                <Td>{scan.totalHosts}</Td>
                <Td>{scan.totalPackets}</Td>
                <Td>{new Date(scan.createdAt).toLocaleString()}</Td>
                <Td>{new Date(scan.updatedAt).toLocaleString()}</Td>
                <Td>
                  <Tooltip label="View Scan" aria-label="View Scan">
                    <IconButton
                      colorScheme="teal"
                      aria-label="View Scan"
                      icon={<ViewIcon />}
                    />
                  </Tooltip>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      ) : (
        <Box w="100%" overflowX="scroll">
          <Table variant="simple" size="md">
            <Thead>
              <Tr>
                <Th fontWeight="bold">N° Scan</Th>
                <Th fontWeight="bold">Filename</Th>
                <Th fontWeight="bold">File Size</Th>
                <Th fontWeight="bold">Total Hosts</Th>
                <Th fontWeight="bold">Total Packets</Th>
                <Th fontWeight="bold">Created At</Th>
                <Th fontWeight="bold">Updated At</Th>
                <Th fontWeight="bold">Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {scans.map(scan => (
                <Tr key={scan.id}>
                  <Td>
                    <Badge colorScheme="teal" fontSize="md">
                      {scan.id}
                    </Badge>
                  </Td>
                  <Td>{scan.filename}</Td>
                  <Td>{scan.fileSize} bytes</Td>
                  <Td>{scan.totalHosts}</Td>
                  <Td>{scan.totalPackets}</Td>
                  <Td>{new Date(scan.createdAt).toLocaleString()}</Td>
                  <Td>{new Date(scan.updatedAt).toLocaleString()}</Td>
                  <Td>
                    <Tooltip label="View Scan" aria-label="View Scan">
                      <IconButton
                        colorScheme="teal"
                        aria-label="View Scan"
                        icon={<ViewIcon />}
                      />
                    </Tooltip>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>
      )}
    </VStack>
  )
}

ScansPage.getLayout = page => <Layout>{page}</Layout>

export default ScansPage
