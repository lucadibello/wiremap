import * as React from "react";
import {
  Box,
  Text,
  Link,
  VStack,
  Grid,
  Table,
  TableCaption,
  TableContainer,
  Tbody,
  Td,
  Tfoot,
  Th,
  Thead,
  Tr,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Container,
  Flex,
  Tooltip,
} from "@chakra-ui/react";
import { ColorModeSwitcher } from "../ColorModeSwitcher";
import Navbar from "../components/navbar";
import TableInfo from "../components/tableinfo";
import AreaChartGraph from "../components/areachartgraph";
import BarChartGraph from "../components/barchartgraph";
import PieChartGraph from "../components/piechartgraph";
import ScatterChartGraph from "../components/scatterchartgraph";
import Graph from "../components/graph/Graph";

const links = [
  { label: "Home", to: "/" },
  { label: "Documentation", to: "/documentation" },
  { label: "Settings", to: "/settings" },
];

const Homepage = () => (
  <Box height="100vh" width="100%" display="flex" flexDirection="column">
    <Flex justify="space-between" align="center" py={6} px={4}>
      <ColorModeSwitcher />
    </Flex>
    <Navbar links={links} />

    <Flex flex="1" flexDirection="column" p={4} height="calc(100% - 3rem)">
      <Box flex="1" textAlign="center" fontSize="xl" p={4}>
        <Graph />

        <TableContainer>
          <Tabs isFitted variant="enclosed" size="md" mt={12}>
            <TabList>
              <Tab>Dashboard</Tab>
              <Tab>Inventory</Tab>
              <Tab>Aletrs</Tab>
              <Tab>Documentation</Tab>
              <Tab>Debug</Tab>
              <Tab>Logs</Tab>
              <Tab>History</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>
                <p>Test graph</p>
                <br></br>

                <h2 className="title">AreaChart</h2>
                <AreaChartGraph />
                <br></br>

                <h2>Bar Chart</h2>
                <BarChartGraph />
              </TabPanel>
              <TabPanel>
                <h2>Scatter Chart</h2>
                <ScatterChartGraph />
              </TabPanel>
              <TabPanel>
                <h2>Pie Chart</h2>
                <PieChartGraph />
              </TabPanel>
            </TabPanels>
          </Tabs>
        </TableContainer>
      </Box>
    </Flex>
  </Box>
);

export default Homepage;
