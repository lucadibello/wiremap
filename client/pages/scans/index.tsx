// import React, { useEffect, useState } from 'react'
// import {
//   Box,
//   VStack,
//   Heading,
//   Text,
//   Table,
//   Thead,
//   Tbody,
//   Tr,
//   Th,
//   Td,
//   Badge,
//   IconButton,
//   Tooltip,
//   useBreakpointValue,
//   Button,
//   Link,
// } from '@chakra-ui/react'
// import { ViewIcon } from '@chakra-ui/icons'
// import { NextPageWithLayout } from '../_app'
// import Layout from '@/components/layouts/Layout'
// import { getScansWithHosts } from '@/service/scan/scan-service'
// import { Scan } from '@/service/scan/service'
// import { useRouter } from 'next/router'
// import { getNetworkGraph } from '@/service/host/host-service'
// import NextLink from 'next/link'

// const ScansPage: NextPageWithLayout = () => {
//   const [scans, setScans] = useState<Scan[]>([])

//   useEffect(() => {
//     getScansWithHosts()
//       .then(scans => setScans(scans))
//       .catch(error => console.error(error))
//   }, [])

//   const displayTable = useBreakpointValue({ base: false, md: true })

//   const router = useRouter()

//   return (
//     <VStack spacing={6} align="stretch">
//       <Heading as="h1" size="lg">
//         Scans
//       </Heading>
//       <Text>Upload a new pcap file here!</Text>
//       <Button
//         colorScheme="teal"
//         onClick={() => {
//           router.push('/scans/new')
//         }}
//       >
//         New Scan
//       </Button>

//       {displayTable ? (
//         <Table variant="simple" size="md">
//           <Thead>
//             <Tr>
//               <Th fontWeight="bold">N° Scan</Th>
//               <Th fontWeight="bold">Filename</Th>
//               <Th fontWeight="bold">File Size</Th>
//               <Th fontWeight="bold">Total Hosts</Th>
//               <Th fontWeight="bold">Total Packets</Th>
//               <Th fontWeight="bold">Created At</Th>
//               <Th fontWeight="bold">Updated At</Th>
//               <Th fontWeight="bold">Actions</Th>
//             </Tr>
//           </Thead>
//           <Tbody>
//             {scans.map(scan => (
//               <Tr key={scan.id}>
//                 <Td>
//                   <Badge colorScheme="teal" fontSize="md">
//                     {scan.id}
//                   </Badge>
//                 </Td>
//                 <Td>{scan.filename}</Td>
//                 <Td>{scan.fileSize} bytes</Td>
//                 <Td>
//                   <Button colorScheme="teal" variant="outline">
//                     <NextLink
//                       href={`/hosts?hosts=${JSON.stringify(scan.hosts)}`}
//                       passHref
//                     >
//                       <Link>{scan.totalHosts}</Link>
//                     </NextLink>
//                   </Button>
//                 </Td>
//                 <Td>{scan.totalPackets}</Td>
//                 <Td>{new Date(scan.createdAt).toLocaleString()}</Td>
//                 <Td>{new Date(scan.updatedAt).toLocaleString()}</Td>
//                 <Td>
//                   <Tooltip label="View Scan" aria-label="View Scan">
//                     <IconButton
//                       colorScheme="teal"
//                       aria-label="View Scan"
//                       icon={<ViewIcon />}
//                       onClick={async () => {
//                         const networkGraphData = await getNetworkGraph({
//                           scanId: scan.id,
//                         })
//                         const scanId = scan.id
//                         router.push({
//                           pathname: '/dashboard',
//                           query: {
//                             networkGraphData: JSON.stringify(networkGraphData),
//                             hosts: JSON.stringify(scan.hosts),
//                             scanId: scanId,
//                           },
//                         })
//                       }}
//                     />
//                   </Tooltip>
//                 </Td>
//               </Tr>
//             ))}
//           </Tbody>
//         </Table>
//       ) : (
//         <Box w="100%" overflowX="scroll">
//           <Table variant="simple" size="md">
//             <Thead>
//               <Tr>
//                 <Th fontWeight="bold">N° Scan</Th>
//                 <Th fontWeight="bold">Filename</Th>
//                 <Th fontWeight="bold">File Size</Th>
//                 <Th fontWeight="bold">Total Hosts</Th>
//                 <Th fontWeight="bold">Total Packets</Th>
//                 <Th fontWeight="bold">Created At</Th>
//                 <Th fontWeight="bold">Updated At</Th>
//                 <Th fontWeight="bold">Actions</Th>
//               </Tr>
//             </Thead>
//             <Tbody>
//               {scans.map(scan => (
//                 <Tr key={scan.id}>
//                   <Td>
//                     <Badge colorScheme="teal" fontSize="md">
//                       {scan.id}
//                     </Badge>
//                   </Td>
//                   <Td>{scan.filename}</Td>
//                   <Td>{scan.fileSize} bytes</Td>
//                   <Td>
//                     <Button colorScheme="teal" variant="outline">
//                       <NextLink
//                         href={`/hosts?hosts=${JSON.stringify(scan.hosts)}`}
//                         passHref
//                       >
//                         <Link>{scan.totalHosts}</Link>
//                       </NextLink>
//                     </Button>
//                   </Td>
//                   <Td>{scan.totalPackets}</Td>
//                   <Td>{new Date(scan.createdAt).toLocaleString()}</Td>
//                   <Td>{new Date(scan.updatedAt).toLocaleString()}</Td>
//                   <Td>
//                     <Tooltip label="View Scan" aria-label="View Scan">
//                       <IconButton
//                         colorScheme="teal"
//                         aria-label="View Scan"
//                         icon={<ViewIcon />}
//                         onClick={async () => {
//                           const networkGraphData = await getNetworkGraph({
//                             scanId: scan.id,
//                           })
//                           const scanId = scan.id
//                           router.push({
//                             pathname: '/',
//                             query: {
//                               networkGraphData:
//                                 JSON.stringify(networkGraphData),
//                               scanId: scanId,
//                             },
//                           })
//                         }}
//                       />
//                     </Tooltip>
//                   </Td>
//                 </Tr>
//               ))}
//             </Tbody>
//           </Table>
//         </Box>
//       )}
//     </VStack>
//   )
// }

// ScansPage.getLayout = page => <Layout>{page}</Layout>

// export default ScansPage

import React, { useEffect, useState } from 'react'
import {
  Box,
  VStack,
  Heading,
  Text,
  Badge,
  IconButton,
  Tooltip,
  useBreakpointValue,
  Button,
  Link,
  SimpleGrid,
  HStack,
  Flex,
  Center,
} from '@chakra-ui/react'
import { ViewIcon } from '@chakra-ui/icons'
import { NextPageWithLayout } from '../_app'
import Layout from '@/components/layouts/Layout'
import { getScansWithHosts } from '@/service/scan/scan-service'
import { Scan } from '@/service/scan/service'
import { useRouter } from 'next/router'
import { getNetworkGraph } from '@/service/host/host-service'
import NextLink from 'next/link'

const ScanCard = ({ scan, onView }: { scan: Scan; onView: () => void }) => (
  <Box
    borderWidth={2}
    borderRadius="lg"
    borderColor="gray.200"
    boxShadow="md"
    p={4}
    _hover={{
      boxShadow: 'xl',
      cursor: 'pointer',
      borderColor: 'blue.500',
    }}
    transition="box-shadow 0.2s, border-color 0.2s"
  >
    <Center>
      <Heading as="h2" size="md" mt={2} mb={4}>
        {scan.filename.replace('.pcap', '')}
      </Heading>
    </Center>

    <VStack spacing={4} align="start">
      <Text>
        <strong>File Size:</strong> {scan.fileSize} bytes
      </Text>
      <Text>
        {' '}
        <strong>File Size:</strong> Total Hosts: {scan.totalHosts}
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
        <Button
          colorScheme="teal"
          variant="outline"
          size="sm"
          onClick={e => {
            e.stopPropagation()
            onView()
          }}
        >
          View Scan
        </Button>
        <NextLink href={`/hosts?hosts=${JSON.stringify(scan.hosts)}`} passHref>
          <Button as={Link} colorScheme="teal" size="sm">
            View Hosts
          </Button>
        </NextLink>
      </HStack>
    </VStack>
  </Box>
)

const ScansPage: NextPageWithLayout = () => {
  const [scans, setScans] = useState<Scan[]>([])

  useEffect(() => {
    getScansWithHosts()
      .then(scans => setScans(scans))
      .catch(error => console.error(error))
  }, [])

  const router = useRouter()

  const columns = useBreakpointValue({ base: 1, md: 2, lg: 3 })

  return (
    <VStack spacing={6} align="stretch">
      <Flex justifyContent="space-between" alignItems="center" w="100%">
        <Heading as="h1" size="lg">
          Scans
        </Heading>
        <VStack spacing={1}>
          <Text fontSize="sm">Upload a new pcap file here!</Text>
          <Button
            colorScheme="teal"
            size="md"
            onClick={() => {
              router.push('/scans/new')
            }}
            _hover={{ boxShadow: 'xl' }}
            boxShadow="md"
            borderRadius="50%"
            p={4}
            minWidth="50px"
            minHeight="50px"
            fontSize="xl"
            fontWeight="bold"
            position="relative"
            zIndex={1}
          >
            +
          </Button>
        </VStack>
      </Flex>

      <SimpleGrid columns={columns} spacing={6} w="100%">
        {scans.map(scan => (
          <ScanCard
            key={scan.id}
            scan={scan}
            onView={async () => {
              const networkGraphData = await getNetworkGraph({
                scanId: scan.id,
              })
              const scanId = scan.id
              router.push({
                pathname: '/dashboard',
                query: {
                  networkGraphData: JSON.stringify(networkGraphData),
                  hosts: JSON.stringify(scan.hosts),
                  scanId: scanId,
                },
              })
            }}
          />
        ))}
      </SimpleGrid>
    </VStack>
  )
}

ScansPage.getLayout = page => <Layout>{page}</Layout>

export default ScansPage
