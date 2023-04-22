import React, { useState } from 'react'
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
import InitialHosts from '@/components/nodegraph/initial-packets'
import DashboardCharts from '@/components/DashboardCharts'
import { NextPageWithLayout } from './_app'
import Layout from '@/components/layouts/Layout'
import StarGraph from '@/components/nodegraph/d3graph'
import InitialPackets from '@/components/nodegraph/initial-packets'

const HomePage: NextPageWithLayout = () => {
  const [resizableHeight, setResizableHeight] = useState('30%')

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
          minHeight={25}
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
              height: '50px',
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
            backgroundColor={useColorModeValue('green.100', 'black')}
          >
            <StarGraph hosts={InitialHosts} />
          </Box>
        </Resizable>
        <Box position="relative" bg={bgColor} minHeight="100%">
          <Tabs isFitted variant="enclosed" size="md">
            <TabList>
              <Tab color={textColor}>Dashboard</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>
                <DashboardCharts packets={InitialPackets} />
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