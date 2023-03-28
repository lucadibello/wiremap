import {
  Box,
  TableContainer,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Flex,
} from "@chakra-ui/react";
import { ColorModeSwitcher } from "../ColorModeSwitcher";
import Navbar from "../components/navbar";
import Graph from "../components/nodegraph/Graph";
import DashboardTab from "../components/tabs/DashboardTab";
import DataTab from "../components/tabs/DataTab";
import PieChartsTab from "../components/tabs/PiechartTab";
import LogsTab from "../components/tabs/LogsTab";
import AlertsTab from "../components/tabs/AlertsTab";
import HistoryTab from "../components/tabs/HistoryTab";
import DebugTab from "../components/tabs/DebugTab";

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
        </TableContainer>
      </Box>
    </Flex>
  </Box>
);

export default Homepage;
