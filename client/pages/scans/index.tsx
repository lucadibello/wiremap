import React, { useEffect, useState } from 'react'
import {
  Box,
  VStack,
  Heading,
  Text,
  useBreakpointValue,
  Button,
  Link,
  SimpleGrid,
  HStack,
  Flex,
  Center,
} from '@chakra-ui/react'
import { NextPageWithLayout } from '../_app'
import Layout from '@/components/layouts/Layout'
import { getScansWithHosts } from '@/service/scan/scan-service'
import { Scan } from '@/service/scan/service'
import { useRouter } from 'next/router'
import { getNetworkGraph } from '@/service/host/host-service'
import NextLink from 'next/link'

const ScanCard = ({ scan, onView }: { scan: Scan; onView: () => void }) => (
  <Box
    borderWidth={2}
    borderRadius="lg"
    borderColor="gray.200"
    boxShadow="md"
    p={4}
    _hover={{
      boxShadow: 'xl',
      cursor: 'pointer',
      borderColor: 'blue.500',
    }}
    transition="box-shadow 0.2s, border-color 0.2s"
  >
    <Center>
      <Heading as="h2" size="md" mt={2} mb={4}>
        {scan.filename.replace('.pcap', '')}
      </Heading>
    </Center>

    <VStack spacing={4} align="start">
      <Text>
        <strong>File Size:</strong> {scan.fileSize} bytes
      </Text>
      <Text>
        <strong>Total Hosts:</strong> Total Hosts: {scan.totalHosts}
      </Text>
      <Text>
        <strong>Total Packets:</strong> {scan.totalPackets}
      </Text>
      <Text>
        <strong>Created At:</strong> {new Date(scan.createdAt).toLocaleString()}
      </Text>
      <Text>
        <strong>Updated At:</strong> {new Date(scan.updatedAt).toLocaleString()}
      </Text>

      <HStack spacing={4}>
        <Button
          colorScheme="teal"
          variant="outline"
          size="sm"
          onClick={e => {
            e.stopPropagation()
            onView()
          }}
        >
          View Scan
        </Button>
        <NextLink href={`/hosts?hosts=${JSON.stringify(scan.hosts)}`} passHref>
          <Link
            as="button"
            colorScheme="teal"
            size="sm"
            textDecoration="none"
            p={2}
            borderWidth={1}
            borderRadius="md"
            borderColor="teal.500"
            _hover={{
              backgroundColor: 'teal.500',
              color: 'white',
            }}
          >
            View Hosts
          </Link>
        </NextLink>
      </HStack>
    </VStack>
  </Box>
)

const ScansPage: NextPageWithLayout = () => {
  const [scans, setScans] = useState<Scan[]>([])

  useEffect(() => {
    getScansWithHosts()
      .then(scans => setScans(scans))
      .catch(error => console.error(error))
  }, [])

  const router = useRouter()

  const columns = useBreakpointValue({ base: 1, md: 2, lg: 3 })
  return (
    <VStack spacing={6} align="stretch">
      <Flex justifyContent="space-between" alignItems="center" w="100%">
        <Heading as="h1" size="lg">
          Scans
        </Heading>
        <VStack spacing={1}>
          <Text fontSize="sm">Upload a new pcap file here!</Text>
          <Button
            colorScheme="teal"
            size="md"
            onClick={() => {
              router.push('/scans/new')
            }}
            _hover={{ boxShadow: 'xl' }}
            boxShadow="md"
            borderRadius="50%"
            p={4}
            minWidth="50px"
            minHeight="50px"
            fontSize="xl"
            fontWeight="bold"
            position="relative"
          >
            +
          </Button>
        </VStack>
      </Flex>

      <SimpleGrid columns={columns} spacing={6} w="100%">
        {scans.map(scan => (
          // <ScanCard
          //   key={scan.id}
          //   scan={scan}
          //   onView={async () => {
          //     const networkGraphData = await getNetworkGraph({
          //       scanId: scan.id,
          //     })
          //     const scanId = scan.id
          //     router.push({
          //       pathname: '/dashboard',
          //       query: {
          //         networkGraphData: JSON.stringify(networkGraphData),
          //         hosts: JSON.stringify(scan.hosts),
          //         scanId: scanId,
          //       },
          //     })
          //   }}
          // />
          <ScanCard
            key={scan.id}
            scan={scan}
            onView={() => {
              router.push(`/scans/${scan.id}`)
            }}
          />
        ))}
      </SimpleGrid>
    </VStack>
  )
}

ScansPage.getLayout = page => <Layout>{page}</Layout>

export default ScansPage
