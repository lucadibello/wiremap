import React, { useEffect, useState } from 'react'
import styles from 'styles/Homepage.module.css'
import {
  Box,
  Text,
  Button,
  CircularProgress,
  Flex,
  Heading,
  Icon,
  useColorModeValue,
  useToast,
  Divider,
  HStack,
  IconButton,
  ListItem,
  List,
  ListIcon,
} from '@chakra-ui/react'
import { Resizable } from 're-resizable'
import { NextPageWithLayout } from '../_app'
import Layout from '@/components/layouts/Layout'
import StarGraph from '@/components/nodegraph/d3graph'
import { NetworkGraphData } from '@/service/networkgraph/service'
import { useRouter } from 'next/router'
import HostCharts from '@/components/HostCharts'
import { getNetworkGraph } from '@/service/host/host-service'
import { getScan } from '@/service/scan/scan-service'
import { ScanWithHosts } from '@/service/scan/service'
import { FiAlertCircle, FiArrowLeft, FiCheckCircle, FiPackage, FiShare2 } from 'react-icons/fi'
import Link from 'next/link'
import HostTimeline from '@/components/nodegraph/HostTimeline'

const HomePage: NextPageWithLayout = () => {
  const [resizableHeight, setResizableHeight] = useState('30%')
  const [packetsData, setPacketsData] = useState([])
  const [networkGraphData, setNetworkGraphData] = useState<NetworkGraphData>()
  const [scan, setScan] = useState<ScanWithHosts>()

  // States for loading 
  const [isLoadingScan, setIsLoadingScan] = useState(false)
  const [isLoadingNetworkGraph, setIsLoadingNetworkGraph] = useState(false)
  const [hasError, setHasError] = useState(false)

  // Load hooks
  const router = useRouter()
  const toast = useToast()

  // Extract scan id from url
  const scanIdFromUrl = parseInt(router.query.id as string)

  useEffect(() => {
    // If no scan id is provided, do nothing
    if (!scanIdFromUrl) {
      return
    }

    // Set loading state
    setIsLoadingScan(true)
    setIsLoadingNetworkGraph(true)

    // If scan id provided, fetch scan
    getScan(scanIdFromUrl).then((scan) => {
      // Set scan
      setScan(scan)
      // Now, fetch the network graph
      getNetworkGraph({ scanId: scan.id }).then((networkData) => {
        setNetworkGraphData(networkData)
      }).catch((err) => {
        // Display error toast
        toast({
          title: 'Error while fetching network graph',
          description: err.message,
          status: 'error',
          duration: 5000,
          isClosable: true,
        })

        // Set error state
        setHasError(true)
      }).finally(() => {
        setIsLoadingNetworkGraph(false)
      })
    }).catch((err) => {
      // Display error toast
      toast({
        title: 'Error while fetching scan',
        description: err.message,
        status: 'error',
        duration: 5000,
        isClosable: true,
      })

      // Set error state
      setHasError(true)
    }).finally(() => {
      setIsLoadingScan(false)
    })
  }, [scanIdFromUrl, toast])

  const handleResizeStop = (
    _e: any,
    _direction: any,
    ref: { style: { height: React.SetStateAction<string> } },
    _d: any
  ) => {
    setResizableHeight(ref.style.height)
  }

  const bgColor = useColorModeValue('white', 'gray.800')
  const textColor = useColorModeValue('black', 'white')
  const graphBgColor = useColorModeValue('gray.200', 'black')

  if (isLoadingScan || isLoadingNetworkGraph || !scan || !networkGraphData) {
    return (
      <Flex height="80vh" width="100%" alignItems="center" justifyContent="center">
        <CircularProgress isIndeterminate color="blue.500" />
      </Flex >
    )
  }

  if (hasError) {
    return (
      <Flex height="80vh" width="100%" alignItems="center" justifyContent="center" flexDir={"column"} gap={4}>
        {/* Error icon */}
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
    <Box height={"100vh"} width="100%" display="flex" flexDirection="column">
      {/* Button to go back to scans */}
      <HStack spacing={3} alignItems="center">
        <IconButton
          aria-label="Go back to scans"
          icon={<Icon as={FiArrowLeft} />}
          onClick={() => router.push('/scans')}
          variant={'ghost'}
          colorScheme={'blue'}
        />
        <Text fontSize="lg">
          Go back to scans
        </Text>
      </HStack>

      {/* Scan information */}
      <List spacing={3} mt={3}>
        <ListItem>
          <Heading as="h1" size="lg" display="inline" color={textColor}>
            {scan.filename}
          </Heading>
        </ListItem>
        <ListItem>
          <ListIcon as={FiCheckCircle} color='green.500' />
          <Text fontSize="md" color={textColor} display={"inline"}>
            Created at {new Date(scan.createdAt).toLocaleString()}
          </Text>
        </ListItem>
        <ListItem>
          <ListIcon as={FiShare2} color='green.500' />
          <Text fontSize="md" color={textColor} display={"inline"}>
            {scan.hosts.length.toLocaleString()} hosts
          </Text>
        </ListItem>
        <ListItem>
          <ListIcon as={FiPackage} color='green.500' />
          <Text fontSize="md" color={textColor} display={"inline"}>
            {scan.totalPackets.toLocaleString()} packets
          </Text>
        </ListItem>
      </List>

      <Divider mb={4} mt={2} />

      <Box flex="1">
        <Resizable
          className={styles['resizable-container']}
          size={{ width: '100%', height: resizableHeight }}
          minHeight={"15%"}
          maxHeight="100%"
          enable={{
            top: false,
            right: false,
            bottom: true,
            left: false,
            topRight: false,
            bottomRight: false,
            bottomLeft: false,
            topLeft: false,
          }}
          handleStyles={{
            bottom: {
              /* DRAG BAR */
              height: '8px',
              width: '100%',
              background: 'transparent',
              cursor: 'row-resize',
              borderTop: '3px solid #aaa',
              borderBottom: '3px solid #aaa',
              margin: '0px',
              zIndex: 1,
              paddingTop: '2px',
            },
          }}
          onResizeStop={handleResizeStop}
        >
          <Box
            className={styles['graph-container']}
            flex="1"
            textAlign="center"
            fontSize="xl"
            backgroundColor={graphBgColor}
          >
            {networkGraphData && scan && (
              <StarGraph
                scanId={scan.id}
                hosts={networkGraphData.nodes}
                scanHosts={scan.hosts}
                onUpdateTimeline={setPacketsData}
              />
            )}
          </Box>
        </Resizable>
        <Box bg={"gray.100"} mt={4}>
          {/* Host timeline */}
          <Box overflowX="scroll" width="full">
            <HostTimeline packetsData={packetsData} />
          </Box>

          {/* Host Network statistics chart */}
          <Box my={4}>
            <Heading as="h2" size="lg">
              Network Statistics
            </Heading>
            <HostCharts
              scanHosts={scan?.hosts}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

HomePage.getLayout = page => <Layout>{page}</Layout>

export default HomePage
