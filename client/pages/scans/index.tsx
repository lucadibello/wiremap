import React, { useEffect, useState } from 'react'
import {
  VStack,
  Heading,
  Text,
  useBreakpointValue,
  Button,
  SimpleGrid,
  Flex,
} from '@chakra-ui/react'
import { NextPageWithLayout } from '../_app'
import Layout from '@/components/layouts/Layout'
import { getScans } from '@/service/scan/scan-service'
import { Scan } from '@/service/scan/service'
import { useRouter } from 'next/router'
import ScanCard from '@/components/scan/ScanCard'

const ScansPage: NextPageWithLayout = () => {
  const [scans, setScans] = useState<Scan[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    getScans()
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

      {scans.length > 0 ? (
        <SimpleGrid columns={columns} spacing={6} w="100%">
          {scans.map((scan, idx) => (
            <ScanCard
              id={idx + 1}
              key={scan.id}
              scan={scan}
            />
          ))}
        </SimpleGrid>
      ) : (
        <Text fontSize="xl">No scans found.</Text>
      )}
    </VStack>
  )
}

ScansPage.getLayout = page => <Layout>{page}</Layout>

export default ScansPage
