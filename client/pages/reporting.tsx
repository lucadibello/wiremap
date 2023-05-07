import React, { useEffect, useState } from 'react'
import {
  Box,
  VStack,
  Stack,
  Heading,
  Button,
  Text,
  Textarea,
  FormControl,
  FormLabel,
  Input,
  Select,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableCaption,
  Flex,
  useBreakpointValue,
  StackDirection,
  Container,
  useColorMode,
} from '@chakra-ui/react'
import { NextPageWithLayout } from './_app'
import Layout from '@/components/layouts/Layout'

interface Note {
  id: number
  title: string
  date: string
  description: string
  tag: string
}

const ReportingPage: NextPageWithLayout = () => {
  const loadNotes = () => {
    if (typeof window !== 'undefined') {
      const storedNotes = window.localStorage.getItem('notes')
      return storedNotes ? JSON.parse(storedNotes) : []
    }
    return []
  }

  const [notes, setNotes] = useState<Note[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tag, setTag] = useState('normal')
  const { colorMode } = useColorMode()
  const containerBg = colorMode === 'light' ? 'gray.100' : 'gray.800'
  const tableBg = colorMode === 'light' ? 'gray.50' : 'gray.700'
  const textColor = colorMode === 'light' ? 'black' : 'white'

  const truncate = (text: string) => {
    return text.length > 30 ? text.substring(0, 30) + '...' : text
  }

  useEffect(() => {
    setNotes(loadNotes())
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('notes', JSON.stringify(notes))
    }
  }, [notes])

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      title,
      date: new Date().toLocaleDateString(),
      description,
      tag,
    }
    setNotes((prevNotes: any) => [...prevNotes, newNote])
    setTitle('')
    setDescription('')
    setTag('normal')
  }

  const getTagColor = (tagValue: string) => {
    switch (tagValue) {
      case 'high':
        return 'red.500'
      case 'important':
        return 'orange.500'
      case 'normal':
        return 'yellow.500'
      case 'done':
        return 'green.500'
      default:
        return 'gray.500'
    }
  }
  const stackDirection = useBreakpointValue<StackDirection | undefined>({
    base: 'column',
    md: 'row',
  })

  return (
    <Container maxW="container.xl" py={12}>
      <Heading mb={6} color={textColor}>
        Reporting Page
      </Heading>
      <Stack direction={stackDirection} spacing={{ base: '20px', md: '40px' }}>
        <Box
          width="100%"
          p={5}
          borderRadius="lg"
          boxShadow="sm"
          bg={containerBg}
          mb={{ base: '20px', md: '0' }}
        >
          <VStack spacing="20px">
            <FormControl id="noteTitle">
              <FormLabel>Title</FormLabel>
              <Input value={title} onChange={e => setTitle(e.target.value)} />
            </FormControl>
            <FormControl id="noteDescription">
              <FormLabel>Description</FormLabel>
              <Textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
            </FormControl>
            <FormControl id="noteTag">
              <FormLabel>Tag</FormLabel>
              <Select value={tag} onChange={e => setTag(e.target.value)}>
                <option value="high">High</option>
                <option value="important">Important</option>
                <option value="normal">Normal</option>
                <option value="done">Done</option>
              </Select>
            </FormControl>
            <Button onClick={addNote}>Add Note</Button>
          </VStack>
        </Box>
        <Box
          overflowX={{ base: 'auto', md: 'initial' }}
          borderWidth={1}
          borderRadius="lg"
          p={4}
          boxShadow="sm"
          bg={tableBg}
          flexGrow={1}
        >
          <Table variant="simple">
            <TableCaption>Notes List</TableCaption>
            <Thead>
              <Tr>
                <Th>Title</Th>
                <Th>Date</Th>
                <Th>Description</Th>
                <Th>Tag</Th>
              </Tr>
            </Thead>
            <Tbody>
              {notes.map((note: Note) => (
                <Tr key={note.id}>
                  <Td>{truncate(note.title)}</Td>
                  <Td>{note.date}</Td>
                  <Td>{truncate(note.description)}</Td>
                  <Td color={getTagColor(note.tag)}>{note.tag}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
          {notes.length === 0 && (
            <Text
              fontSize="xl"
              fontWeight="bold"
              color="gray.500"
              textAlign="center"
              mt={4}
            >
              No notes yet.
            </Text>
          )}
        </Box>
      </Stack>
    </Container>
  )
}

ReportingPage.getLayout = page => <Layout>{page}</Layout>

export default ReportingPage
