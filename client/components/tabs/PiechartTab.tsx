import { VStack, Heading, Box } from "@chakra-ui/react";
import React from "react";
import PieChartGraph from "../graphs/piechartgraph";

const PieChartsTab = () => {
  return (
    <VStack spacing={6} width="100%">
      <Heading as="h2" size="lg">
        Pie Charts
      </Heading>

      <Box width="100%">
        <Heading as="h3" size="md" mb={4}>
          Pie Chart 1
        </Heading>
        <PieChartGraph />
      </Box>

      <Box width="100%">
        <Heading as="h3" size="md" mb={4}>
          Pie Chart 2
        </Heading>
        <PieChartGraph />
      </Box>
    </VStack>
  );
};

export default PieChartsTab;
