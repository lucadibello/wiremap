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
  Tooltip,
  Flex,
  useBreakpointValue,
  Button,
} from '@chakra-ui/react'
import { NextPageWithLayout } from '../_app'
import Layout from '@/components/layouts/Layout'
import { getHostsJSON } from '@/lib/getHostsJSON'
import { useRouter } from 'next/router'
import { Host } from '@/service/host/service'
import { getHosts, getHostsScan } from '@/service/host/host-service'

const HostsPage: NextPageWithLayout = () => {
  const displayTable = useBreakpointValue({ base: false, md: true })

  const router = useRouter()

  const hosts: Host[] = router.query.hosts
    ? JSON.parse(router.query.hosts as string)
    : []

  return (
    <VStack spacing={6} align="stretch">
      <Heading as="h1" size="lg">
        Hosts
      </Heading>

      {displayTable ? (
        <Table variant="simple" size="md">
          <Thead>
            <Tr>
              <Th fontWeight="bold">N° Host</Th>
              <Th fontWeight="bold">IP address</Th>
              <Th fontWeight="bold">Mac address</Th>
              <Th fontWeight="bold">Packet sent</Th>
            </Tr>
          </Thead>
          <Tbody>
            {hosts.map(host => (
              <Tr key={host.id}>
                <Td>
                  <Badge colorScheme="teal" fontSize="md">
                    {host.id}
                  </Badge>
                </Td>
                <Td>{host.ip}</Td>
                <Td>{host.mac}</Td>
                <Td>{host.packetsSent}</Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      ) : (
        <Box w="100%" overflowX="scroll">
          <Table variant="simple" size="md">
            <Thead>
              <Tr>
                <Th fontWeight="bold">N° Host</Th>
                <Th fontWeight="bold">IP address</Th>
                <Th fontWeight="bold">Mac address</Th>
                <Th fontWeight="bold">Packet sent</Th>
              </Tr>
            </Thead>
            <Tbody>
              {hosts.map(host => (
                <Tr key={host.id}>
                  <Td>
                    <Badge colorScheme="teal" fontSize="md">
                      {host.id}
                    </Badge>
                  </Td>
                  <Td>{host.ip}</Td>
                  <Td>{host.mac}</Td>
                  <Td>{host.packetsSent}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>
      )}
    </VStack>
  )
}

HostsPage.getLayout = page => <Layout>{page}</Layout>

export default HostsPage
