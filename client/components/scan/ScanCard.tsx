import { Scan } from "@/service/scan/service";
import { Text, Heading, VStack, HStack, Button, useColorModeValue, Divider, Card, CardBody, Badge } from "@chakra-ui/react";
import { Link } from '@chakra-ui/next-js'
import { convertFileSize } from "@/util/files";

interface ScanCardProps {
  id: number
  scan: Scan
  onView: () => void
}

const ScanCard = ({ id, scan, onView }: ScanCardProps) => {
  const buttonTheme = useColorModeValue('blue', 'teal')
  return (
    <Card
      boxShadow="md"
    >
      <CardBody>
        <HStack justifyContent={'space-between'}>
          <Heading as="h2" size="md" mt={2}>
            {scan.filename}
          </Heading>
          <Badge colorScheme="green" fontSize="sm">
            #{id}
          </Badge>
        </HStack>

        <Divider mt={1} mb={4} />

        <VStack spacing={4} align="start">
          <Text>
            <strong>File Size:</strong> {convertFileSize(scan.fileSize)}
          </Text>
          <Text>
            <strong>Total Hosts:</strong> {scan.totalHosts}
          </Text>
          <Text>
            <strong>Total Packets:</strong> {scan.totalPackets}
          </Text>
          <Text>
            <strong>Created At:</strong> {new Date(scan.createdAt).toLocaleString()}
          </Text>
          <Text>
            <strong>Updated At:</strong> {new Date(scan.updatedAt).toLocaleString()}
          </Text>

          <HStack spacing={4}>
            <Button colorScheme={buttonTheme} variant="outline" size="sm" onClick={onView}>
              View Scan
            </Button>
            <Link href={`/scans/${scan.id}/hosts}`}>
              <Button colorScheme={buttonTheme} variant="outline" size="sm">
                View Hosts
              </Button>
            </Link>
          </HStack>
        </VStack>
      </CardBody>
    </Card >
  )
}

export default ScanCard