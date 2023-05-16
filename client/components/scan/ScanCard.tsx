import { Scan } from "@/service/scan/service";
import { Text, Heading, VStack, HStack, Button, useColorModeValue, Divider, Card, CardBody, Badge } from "@chakra-ui/react";
import { Link } from '@chakra-ui/next-js'
import { compactFilename, convertFileSize } from "@/util/files";

interface ScanCardProps {
  id: number
  scan: Scan
}

const ScanCard = ({ id, scan }: ScanCardProps) => {
  const buttonTheme = useColorModeValue('blue', 'teal')
  return (
    <Card
      boxShadow="md"
    >
      <CardBody w="100%">
        <HStack justifyContent={'space-between'}>
          <Heading size="md" mt={2} mb={2} whiteSpace={'nowrap'} overflow={'hidden'} textOverflow={'ellipsis'}>
            {compactFilename(scan.filename)}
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
            <Link href={`/scans/${scan.id}`}>
              <Button colorScheme={buttonTheme} size="sm">
                View Scan
              </Button>
            </Link>
            <Link href={`/scans/${scan.id}/hosts`}>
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