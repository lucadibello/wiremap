import Graph from '@/components/nodegraph/Graph'
import AlertsTab from '@/components/tabs/AlertsTab'
import DashboardTab from '@/components/tabs/DashboardTab'
import DataTab from '@/components/tabs/DataTab'
import DebugTab from '@/components/tabs/DebugTab'
import HistoryTab from '@/components/tabs/HistoryTab'
import Navbar from '@/components/navbar'
import LogsTab from '@/components/tabs/LogsTab'
import PieChartsTab from '@/components/tabs/PiechartTab'
import React, { useState } from 'react'
import styles from 'styles/Homepage.module.css'
import {
  Box,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
} from '@chakra-ui/react'
import { Resizable } from 're-resizable'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Documentation', href: '/documentation' },
  { label: 'Settings', href: '/settingspage' },
]

const Homepage = () => {
  const [resizableHeight, setResizableHeight] = useState('50%') // change this to set the resizable default height

  const handleResizeStop = (
    e: any,
    direction: any,
    ref: { style: { height: React.SetStateAction<string> } },
    d: any
  ) => {
    setResizableHeight(ref.style.height)
  }

  return (
    <Box height="100vh" width="100%" display="flex" flexDirection="column">
      <Navbar links={links} />
      <Box flex="1" p={4} height="calc(100% - 3rem)">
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
          handleStyles={{ bottom: { height: '10px', background: '#ccc' } }}
          onResizeStop={handleResizeStop}
        >
          <Box
            className={styles['graph-container']}
            flex="1"
            textAlign="center"
            fontSize="xl"
            p={4}
          >
            <Graph />
          </Box>
        </Resizable>
        <Box position="relative" bg="white" minHeight="100%">
          <Tabs isFitted variant="enclosed" size="md">
            <TabList>
              <Tab>Dashboard</Tab>
              <Tab>Data</Tab>
              <Tab>Pie Charts</Tab>
              <Tab>Alerts</Tab>
              <Tab>Logs</Tab>
              <Tab>Debug</Tab>
              <Tab>History</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>
                <DashboardTab />
              </TabPanel>
              <TabPanel>
                <DataTab />
              </TabPanel>
              <TabPanel>
                <PieChartsTab />
              </TabPanel>
              <TabPanel>
                <AlertsTab />
              </TabPanel>
              <TabPanel>
                <LogsTab />
              </TabPanel>
              <TabPanel>
                <DebugTab />
              </TabPanel>
              <TabPanel>
                <HistoryTab />
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Box>
      </Box>
    </Box>
  )
}

export default Homepage
