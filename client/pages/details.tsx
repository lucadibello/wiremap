import React, { useState } from 'react'
import {
  Box,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Heading,
  Input,
  InputGroup,
  InputLeftElement,
  useBreakpointValue,
} from '@chakra-ui/react'
import { SearchIcon } from '@chakra-ui/icons'
import InitialHosts from '@/components/nodegraph/initial-packets'
import { NextPageWithLayout } from './_app'
import Layout from '@/components/layouts/Layout'

const DetailsPage: NextPageWithLayout = () => {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredHosts = InitialHosts.filter(host => {
    const searchString =
      `${host.scan_id} ${host.source_ip} ${host.source_mac} ${host.destination_ip} ${host.destination_mac} ${host.protocol_name} ${host.packet_size_bytes}`.toLowerCase()
    return searchString.includes(searchTerm.toLowerCase())
  })

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value)
  }

  const isResponsive = useBreakpointValue({ base: true, md: false })

  return (
    <Box height="100vh" width="100%" display="flex" flexDirection="column">
      <Box padding="20px">
        <Heading mb={6}>Hosts Details</Heading>
        <InputGroup mb={6}>
          <InputLeftElement pointerEvents="none">
            <SearchIcon color="gray.300" />
          </InputLeftElement>
          <Input
            type="text"
            placeholder="Search for a host by IP..."
            onChange={handleSearchChange}
          />
        </InputGroup>
        {isResponsive ? (
          <Box overflowX="scroll">
            <Table variant="simple">
              <Thead>
                <Tr>
                  <Th>Host</Th>
                  <Th>Source IP</Th>
                  <Th>Source MAC</Th>
                  <Th>Destination IP</Th>
                  <Th>Destination MAC</Th>
                  <Th>Protocol</Th>
                  <Th>Packet Size (bytes)</Th>
                </Tr>
              </Thead>
              <Tbody>
                {filteredHosts.map(host => (
                  <Tr
                    key={`${host.scan_id}-${host.source_ip}-${host.destination_ip}`}
                  >
                    <Td>{host.scan_id}</Td>
                    <Td>{host.source_ip}</Td>
                    <Td>{host.source_mac}</Td>
                    <Td>{host.destination_ip}</Td>
                    <Td>{host.destination_mac}</Td>
                    <Td>{host.protocol_name}</Td>
                    <Td>{host.packet_size_bytes}</Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </Box>
        ) : (
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Host</Th>
                <Th>Source IP</Th>
                <Th>Source MAC</Th>
                <Th>Destination IP</Th>
                <Th>Destination MAC</Th>
                <Th>Protocol</Th>
                <Th>Packet Size (bytes)</Th>
              </Tr>
            </Thead>
            <Tbody>
              {filteredHosts.map(host => (
                <Tr
                  key={`${host.scan_id}-${host.source_ip}-${host.destination_ip}`}
                >
                  <Td>{host.scan_id}</Td>
                  <Td>{host.source_ip}</Td>
                  <Td>{host.source_mac}</Td>
                  <Td>{host.destination_ip}</Td>
                  <Td>{host.destination_mac}</Td>
                  <Td>{host.protocol_name}</Td>
                  <Td>{host.packet_size_bytes}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        )}
      </Box>
    </Box>
  )
}

DetailsPage.getLayout = page => <Layout>{page}</Layout>

export default DetailsPage

// import React, { useState } from 'react'
// import {
//   Box,
//   Table,
//   Thead,
//   Tbody,
//   Tr,
//   Th,
//   Td,
//   Heading,
//   Input,
//   InputGroup,
//   InputLeftElement,
// } from '@chakra-ui/react'
// import { SearchIcon } from '@chakra-ui/icons'
// import { initialNodes } from '@/components/nodegraph/initial-data'
// import InitialHosts from '@/components/nodegraph/initial-hosts'
// import { NextPageWithLayout } from './_app'
// import Layout from '@/components/layouts/Layout'

// const DetailsPage: NextPageWithLayout = () => {
//   const [searchTerm, setSearchTerm] = useState('')

//   const filteredNodes = initialNodes.filter(node =>
//     node.data.label.toLowerCase().includes(searchTerm.toLowerCase())
//   )

//   const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setSearchTerm(event.target.value)
//   }

//   return (
//     <Box height="100vh" width="100%" display="flex" flexDirection="column">
//       <Box padding="20px">
//         <Heading mb={6}>Device Details</Heading>
//         <InputGroup mb={6}>
//           <InputLeftElement pointerEvents="none">
//             <SearchIcon color="gray.300" />
//           </InputLeftElement>
//           <Input
//             type="text"
//             placeholder="Search for a device..."
//             onChange={handleSearchChange}
//           />
//         </InputGroup>
//         <Table variant="simple">
//           <Thead>
//             <Tr>
//               <Th>ID</Th>
//               <Th>Label</Th>
//               <Th>Model</Th>
//               <Th>MAC Address</Th>
//             </Tr>
//           </Thead>
//           <Tbody>
//             {filteredNodes.map(node => (
//               <Tr key={node.id}>
//                 <Td>{node.id}</Td>
//                 <Td>{node.data.label}</Td>
//                 <Td>{node.data.model}</Td>
//                 <Td>{node.data.mac}</Td>
//               </Tr>
//             ))}
//           </Tbody>
//         </Table>
//       </Box>
//     </Box>
//   )
// }

// DetailsPage.getLayout = page => <Layout>{page}</Layout>

// export default DetailsPage
