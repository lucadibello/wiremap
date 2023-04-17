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
} from '@chakra-ui/react'
import { SearchIcon } from '@chakra-ui/icons'
import { initialNodes } from '@/components/nodegraph/initial-data'
import { NextPageWithLayout } from './_app'
import Layout from '@/components/layouts/Layout'

const DetailsPage: NextPageWithLayout = () => {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredNodes = initialNodes.filter(node =>
    node.data.label.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value)
  }

  return (
    <Box height="100vh" width="100%" display="flex" flexDirection="column">
      <Box padding="20px">
        <Heading mb={6}>Device Details</Heading>
        <InputGroup mb={6}>
          <InputLeftElement pointerEvents="none">
            <SearchIcon color="gray.300" />
          </InputLeftElement>
          <Input
            type="text"
            placeholder="Search for a device..."
            onChange={handleSearchChange}
          />
        </InputGroup>
        <Table variant="simple">
          <Thead>
            <Tr>
              <Th>ID</Th>
              <Th>Label</Th>
              <Th>Model</Th>
              <Th>MAC Address</Th>
            </Tr>
          </Thead>
          <Tbody>
            {filteredNodes.map(node => (
              <Tr key={node.id}>
                <Td>{node.id}</Td>
                <Td>{node.data.label}</Td>
                <Td>{node.data.model}</Td>
                <Td>{node.data.mac}</Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>
    </Box>
  )
}

DetailsPage.getLayout = page => <Layout>{page}</Layout>

export default DetailsPage
