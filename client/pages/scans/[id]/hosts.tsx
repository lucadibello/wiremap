import {
  VStack,
  Heading,
  useToast,
  useColorModeValue,
  Skeleton,
  Button,
  Flex,
  Icon,
  Link,
  Box,
  Checkbox,
  HStack,
  Text
} from '@chakra-ui/react'
import { NextPageWithLayout } from '../../_app'
import Layout from '@/components/layouts/Layout'
import { useRouter } from 'next/router'
import { Host } from '@/service/host/service'
import { useEffect, useState } from 'react'
import { getScan } from '@/service/scan/scan-service'
import HostsTable, { HostTableAvailableColumns, defaultColumns } from '@/components/table/HostsTable'
import { FiAlertCircle } from 'react-icons/fi'
import { AnimatePresence, motion } from 'framer-motion'
import HostsQueryBuilder from '@/components/table/HostsQueryBuilder'

const allPossibleColumns: HostTableAvailableColumns = [
  'id',
  'ip',
  'mac',
  'packetsSent'
]

const HostsPage: NextPageWithLayout = () => {
  // States for loading
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [hasError, setHasError] = useState<boolean>(false)
  const [hosts, setHosts] = useState<Host[]>([])
  const [showAdvancedFilters, setShowAdvancedFilters] = useState<boolean>(false)
  const [filtersEnabled, setFiltersEnabled] = useState<boolean>(false)
  const [filteredHosts, setFilteredHosts] = useState<Host[]>([])

  // Load hooks
  const router = useRouter()
  const toast = useToast()

  // Load theme-compliant colors
  const textColor = useColorModeValue('black', 'white')

  // Extract query parameters (scan id)
  const scanIdFromUrl = parseInt(router.query.id as string)

  // Load hosts
  useEffect(() => {
    if (!scanIdFromUrl) {
      return
    }

    setIsLoading(true)
    getScan(scanIdFromUrl).then(scan => {
      setHosts(scan.hosts)
    }).catch(error => {
      console.error(error)
      toast({
        title: 'Error while loading hosts',
        description: error.message,
        status: 'error',
        duration: 5000,
        isClosable: true,
      })
      setHasError(true)
    }).finally(() => {
      setIsLoading(false)
    })
  }, [scanIdFromUrl, toast])

  if (hasError) {
    return (
      <Flex height="90vh" width="100%" alignItems="center" justifyContent="center" flexDir={"column"} gap={4}>
        <Icon as={FiAlertCircle} w={12} h={12} color="red.500" />

        <Heading fontSize="xl" fontWeight="bold" color={textColor}>
          An error occured while fetching the scan data. Please try again later.
        </Heading>

        <Link href="/scans">
          <Button colorScheme="blue">Go back to scans</Button>
        </Link>
      </Flex >
    )
  }

  return (
    <VStack spacing={6} align="stretch">
      <Heading as="h1" size="lg">
        Hosts
      </Heading>

      { /* Additional settings */}
      <Box marginTop={"20px"} marginBottom={10}>
        <HStack>
          <Heading size={"md"}>Modular filters</Heading>

          {/* Toggle filters */}
          <Checkbox
            isChecked={showAdvancedFilters}
            onChange={(e) => {

              // If filters are enabled, reset filters
              if (e.target.checked === false) {
                setShowAdvancedFilters(false)
              } else {
                setShowAdvancedFilters(true)
              }
              setFiltersEnabled(false)
            }}
          >
            Enable filters
          </Checkbox>
        </HStack>


        <AnimatePresence>
          {showAdvancedFilters && (
            <Box
              as={motion.div}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <Box>
                <Text>Build your own query using this dynamic query builder.</Text>

                <Box p={4}>
                  <HostsQueryBuilder
                    queryFields={allPossibleColumns}
                    onQueryGenerated={(dataFilters) => {
                      if (dataFilters.length > 0 && hosts.length > 0) {
                        // Enable filters if disabled
                        !filtersEnabled && setFiltersEnabled(true)

                        const filteredCustomers = hosts.filter((customer) => {
                          return dataFilters.every((dataFilter) => dataFilter(customer))
                        })

                        // Set filtered customers
                        setFilteredHosts(filteredCustomers)
                      } else {
                        setFiltersEnabled(false)
                        setFilteredHosts([])
                      }
                    }}
                  />
                </Box>
              </Box>
            </Box>
          )}
        </AnimatePresence>
      </Box>


      <Skeleton isLoaded={!isLoading} minHeight={"50vh"}>
        <HostsTable hosts={filtersEnabled ? filteredHosts : hosts} columns={defaultColumns} />
      </Skeleton>
    </VStack>
  )
}

HostsPage.getLayout = page => <Layout>{page}</Layout>

export default HostsPage
