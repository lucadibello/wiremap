import React from "react";
import { VStack, Heading, Box, Text, SimpleGrid } from "@chakra-ui/react";

interface DebugInfo {
  analysisTime: number;
  packetsAnalyzed: number;
  warnings: number;
  errors: number;
}

// To replace this with real scan data
const debugInfo: DebugInfo = {
  analysisTime: 12.34,
  packetsAnalyzed: 5678,
  warnings: 3,
  errors: 2,
};

const DebugTab = () => {
  return (
    <VStack spacing={6} width="100%">
      <Heading as="h2" size="lg">
        Debug Information
      </Heading>

      <SimpleGrid columns={2} spacing={10} width="100%">
        <Box bg="blue.100" p={6} borderRadius="md" boxShadow="md">
          <Heading as="h3" size="md" mb={2}>
            Analysis Time
          </Heading>
          <Text fontSize="lg" fontWeight="bold">
            {debugInfo.analysisTime.toFixed(2)} seconds
          </Text>
        </Box>

        <Box bg="green.100" p={6} borderRadius="md" boxShadow="md">
          <Heading as="h3" size="md" mb={2}>
            Packets Analyzed
          </Heading>
          <Text fontSize="lg" fontWeight="bold">
            {debugInfo.packetsAnalyzed}
          </Text>
        </Box>

        <Box bg="yellow.100" p={6} borderRadius="md" boxShadow="md">
          <Heading as="h3" size="md" mb={2}>
            Warnings
          </Heading>
          <Text fontSize="lg" fontWeight="bold" color="yellow.500">
            {debugInfo.warnings}
          </Text>
        </Box>

        <Box bg="red.100" p={6} borderRadius="md" boxShadow="md">
          <Heading as="h3" size="md" mb={2}>
            Errors
          </Heading>
          <Text fontSize="lg" fontWeight="bold" color="red.500">
            {debugInfo.errors}
          </Text>
        </Box>
      </SimpleGrid>
    </VStack>
  );
};

export default DebugTab;
