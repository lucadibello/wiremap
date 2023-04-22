import Graph from '@/components/nodegraph/Graph'
import AlertsTab from '@/components/tabs/AlertsTab'
import DebugTab from '@/components/tabs/DebugTab'
import HistoryTab from '@/components/tabs/HistoryTab'
import LogsTab from '@/components/tabs/LogsTab'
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
import PacketTimeline from '@/components/nodegraph/PacketTimeline'
import InitialPackets from '@/components/nodegraph/initial-packets'

const HomePage: NextPageWithLayout = () => {
  const [resizableHeight, setResizableHeight] = useState('30%')

  const handleResizeStop = (
    e: any,
    direction: any,
    ref: { style: { height: React.SetStateAction<string> } },
    d: any
  ) => {
    setResizableHeight(ref.style.height)
  }

  const bgColor = useColorModeValue('white', 'gray.800')
  const textColor = useColorModeValue('black', 'white')

  const uniqueIPs = new Set<string>()

  InitialHosts.forEach(host => {
    uniqueIPs.add(host.source_ip)
    uniqueIPs.add(host.destination_ip)
  })

  const nodes = Array.from(uniqueIPs).map(ip => ({
    id: ip,
  }))

  const links = InitialHosts.map(host => ({
    source: host.source_ip,
    target: host.destination_ip,
  }))

  const graphData = { nodes, links }

  const handleSize = {
    height: '50px',
    background: '#ccc',
  }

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
            bottom: handleSize,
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

// import Graph from '@/components/nodegraph/Graph'
// import AlertsTab from '@/components/tabs/AlertsTab'
// import DebugTab from '@/components/tabs/DebugTab'
// import HistoryTab from '@/components/tabs/HistoryTab'
// import LogsTab from '@/components/tabs/LogsTab'
// import React, { useState } from 'react'
// import styles from 'styles/Homepage.module.css'
// import {
//   Box,
//   Tab,
//   TabList,
//   TabPanel,
//   TabPanels,
//   Tabs,
//   useColorModeValue,
// } from '@chakra-ui/react'
// import { Resizable } from 're-resizable'
// import InitialHosts from '@/components/nodegraph/initial-packets'
// import DashboardCharts from '@/components/DashboardCharts'
// import { NextPageWithLayout } from './_app'
// import Layout from '@/components/layouts/Layout'
// import StarGraph from '@/components/nodegraph/d3graph'
// import PacketTimeline from '@/components/nodegraph/PacketTimeline'
// import InitialPackets from '@/components/nodegraph/initial-packets'

// const HomePage: NextPageWithLayout = () => {
//   const [resizableHeight, setResizableHeight] = useState('30%') // change this to set the resizable default height

//   const handleResizeStop = (
//     e: any,
//     direction: any,
//     ref: { style: { height: React.SetStateAction<string> } },
//     d: any
//   ) => {
//     setResizableHeight(ref.style.height)
//   }

//   const handleResize = (
//     e: any,
//     direction: any,
//     ref: { style: { height: string } },
//     d: any
//   ) => {
//     const newHeight = parseFloat(ref.style.height) + d.height
//     setResizableHeight(`${newHeight}px`)
//   }

//   const bgColor = useColorModeValue('white', 'gray.800')
//   const textColor = useColorModeValue('black', 'white')

//   const uniqueIPs = new Set<string>()

//   InitialHosts.forEach(host => {
//     uniqueIPs.add(host.source_ip)
//     uniqueIPs.add(host.destination_ip)
//   })

//   const nodes = Array.from(uniqueIPs).map(ip => ({
//     id: ip,
//   }))

//   const links = InitialHosts.map(host => ({
//     source: host.source_ip,
//     target: host.destination_ip,
//   }))

//   const graphData = { nodes, links }

//   return (
//     <Box height="100vh" width="100%" display="flex" flexDirection="column">
//       <Box flex="1">
//         <Resizable
//           className={styles['resizable-container']}
//           size={{ width: '100%', height: resizableHeight }}
//           minHeight={25}
//           maxHeight="100%"
//           enable={{
//             top: false,
//             right: false,
//             bottom: true,
//             left: false,

//             topRight: false,
//             bottomRight: false,
//             bottomLeft: false,
//             topLeft: false,
//           }}
//           handleStyles={{ bottom: { height: '20px', background: '#ccc' } }}
//           onResizeStop={handleResizeStop}
//           onResize={handleResize}
//         >
//           <Box
//             className={styles['graph-container']}
//             flex="1"
//             textAlign="center"
//             fontSize="xl"
//             backgroundColor={useColorModeValue('green.100', 'black')}
//           >
//             {/* <Graph /> */}
//             <StarGraph hosts={InitialHosts} />
//           </Box>
//         </Resizable>
//         <Box position="relative" bg={bgColor} minHeight="100%">
//           <Tabs isFitted variant="enclosed" size="md">
//             <TabList>
//               <Tab color={textColor}>Dashboard</Tab>
//               {/* <Tab color={textColor}>Alerts</Tab>
//               <Tab color={textColor}>Logs</Tab>
//               <Tab color={textColor}>Debug</Tab>
//               <Tab color={textColor}>History</Tab> */}
//             </TabList>
//             <TabPanels>
//               <TabPanel>
//                 <DashboardCharts packets={InitialPackets} />
//               </TabPanel>
//               {/* <TabPanel>
//                 <AlertsTab />
//               </TabPanel>
//               <TabPanel>
//                 <LogsTab />
//               </TabPanel>
//               <TabPanel>
//                 <DebugTab />
//               </TabPanel>
//               <TabPanel>
//                 <HistoryTab />
//               </TabPanel> */}
//             </TabPanels>
//           </Tabs>
//         </Box>
//       </Box>
//     </Box>
//   )
// }

// HomePage.getLayout = page => <Layout>{page}</Layout>

// export default HomePage
