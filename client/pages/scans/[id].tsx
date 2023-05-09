import React, { useEffect, useState } from 'react'
import styles from 'styles/Homepage.module.css'
import {
  Box,
  Flex,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  useColorModeValue,
} from '@chakra-ui/react'
import { Resizable } from 're-resizable'
import { NextPageWithLayout } from '../_app'
import Layout from '@/components/layouts/Layout'
import StarGraph from '@/components/nodegraph/d3graph'
import { NetworkGraphData } from '@/service/networkgraph/service'
import { useRouter } from 'next/router'
import { Host } from '@/service/host/service'
import HostCharts from '@/components/HostCharts'
import { getNetworkGraph } from '@/service/host/host-service'
import { getScansWithHosts } from '@/service/scan/scan-service'

const HomePage: NextPageWithLayout = () => {
  const [resizableHeight, setResizableHeight] = useState('30%')
  const [packetsData, setPacketsData] = useState([])

  const handleUpdateTimeline = (data: any) => {
    setPacketsData(data)
  }

  const [networkGraphData, setNetworkGraphData] = useState<NetworkGraphData>()
  const [scanId, setScanId] = useState<number>()
  const router = useRouter()
  const { id } = router.query
  const [hosts, setHosts] = useState<Host[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const scanIdFromUrl = parseInt(router.query.id as string)
      if (!isNaN(scanIdFromUrl)) {
        const scans = await getScansWithHosts()
        const scan = scans.find(scan => scan.id === scanIdFromUrl)

        if (scan) {
          setScanId(scan.id)
          setHosts(scan.hosts)
          const networkData = await getNetworkGraph({ scanId: scan.id })
          setNetworkGraphData(networkData)
        }
      }
    }
    fetchData()
  }, [router.query.id])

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

  return (
    <Flex height="100vh" width="100%" display="flex" flexDirection="column">
      <Box flex="1">
        <Resizable
          className={styles['resizable-container']}
          size={{ width: '100%', height: resizableHeight }}
          minHeight={100}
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
              height: '40px',
              background: '#ccc',
            },
          }}
          onResizeStop={handleResizeStop}
        >
          <Box
            className={styles['graph-container']}
            flex="1"
            textAlign="center"
            fontSize="xl"
            backgroundColor={useColorModeValue('gray.200', 'black')}
          >
            {networkGraphData && hosts.length > 0 && (
              <StarGraph
                scanId={scanId}
                hosts={networkGraphData.nodes}
                scanHosts={hosts}
                onUpdateTimeline={handleUpdateTimeline}
              />
            )}
          </Box>
        </Resizable>
        <Box position="relative" bg={bgColor} minHeight="100%">
          <Tabs isFitted variant="enclosed" size="md">
            <TabList>
              <Tab color={textColor}>Dashboard</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>
                <HostCharts
                  scanHosts={hosts}
                  scanId={scanId}
                  packetsData={packetsData}
                  onUpdateTimeline={handleUpdateTimeline}
                />
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Box>
      </Box>
    </Flex>
  )
}

HomePage.getLayout = page => <Layout>{page}</Layout>

export default HomePage
