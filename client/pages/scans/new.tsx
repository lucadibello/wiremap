import PcapDropzone from "@/components/PcapDropzone"
import { Box, Button, Flex, Text, useToast } from "@chakra-ui/react"
import { useState } from "react"

/**
 * This page allows the user to upload a PCAP file and start a new scan
 */
const NewScanPage = () => {
  const [file, setFile] = useState<File | null>(null)

  // Load toasts
  const toast = useToast()

  return (
    <Flex direction="column" align="center" justify="center" h="100vh">
      <Box textAlign={"center"}>
        <Text fontSize="4xl">Drop your PCAP file here!</Text>
        <Text fontSize="2xl">We will analyze it and show you the results</Text>
        <br />
        <PcapDropzone
          file={file}
          onDrop={setFile}
          onError={(error) => {
            toast({
              title: "Error",
              description: error.message,
              status: "error",
              duration: 5000,
              isClosable: true,
            })
          }}
        />

        <br />
        {file && (
          <Box>
            <Button colorScheme="blue" onClick={() => console.log("Start scan")}>
              Start scan
            </Button>
          </Box>
        )}
      </Box>
    </Flex>
  )
}

export default NewScanPage