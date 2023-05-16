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
  Container,
  TableContainer,
  ButtonGroup,
  IconButton,
  Icon,
  Tooltip,
  useColorModeValue,
  useDisclosure,
  Portal,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Divider
} from '@chakra-ui/react'
import { NextPageWithLayout } from './_app'
import Layout from '@/components/layouts/Layout'
import { FiEye, FiTrash } from 'react-icons/fi'

interface Note {
  id: number
  title: string
  date: string
  description: string
  priority: 'high' | 'important' | 'normal' | 'done'
}

const ReportingPage: NextPageWithLayout = () => {
  const loadNotes = () => {
    const storedNotes = localStorage.getItem('notes')
    return storedNotes ? JSON.parse(storedNotes) : []
  }

  const [notes, setNotes] = useState<Note[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('normal')
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)

  const containerBg = useColorModeValue('gray.100', 'gray.800')
  const tableBg = useColorModeValue('gray.50', 'gray.700')
  const textColor = useColorModeValue('black', 'white')

  const { isOpen, onOpen, onClose } = useDisclosure()

  const truncate = (text: string) => {
    return text.length > 30 ? text.substring(0, 30) + '...' : text
  }

  useEffect(() => {
    console.log('load notes', loadNotes())
    setNotes(loadNotes())
  }, [])

  // Clear note on modal close
  useEffect(() => {
    if (!isOpen) {
      setSelectedNote(null)
    }
  }, [isOpen])

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      title,
      date: new Date().toLocaleDateString(),
      description,
      priority,
    }
    setNotes((prevNotes: any) => [...prevNotes, newNote])
    setTitle('')
    setDescription('')
    setPriority('normal')
  }

  const getPriorityColor = (priorityValue: string) => {
    switch (priorityValue) {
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

  return (
    <Container maxW="container.xl" py={12}>
      <Heading mb={2} color={textColor}>
        Reporting
      </Heading>
      <Text mb={6} color={textColor}>
        With this page, you can add notes about your scans.
      </Text>

      <Divider mb={6} />
      <Stack direction={{ base: 'column', xl: 'row' }} spacing={{ base: '20px', md: '40px' }}>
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
            <FormControl id="notePriority">
              <FormLabel>Priority</FormLabel>
              <Select value={priority} onChange={e => setPriority(e.target.value)}>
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
          <TableContainer>
            <Table variant="simple">
              <TableCaption>Notes List</TableCaption>
              <Thead>
                <Tr>
                  <Th>Title</Th>
                  <Th>Date</Th>
                  <Th>Description</Th>
                  <Th>Priority</Th>
                  <Th></Th>
                </Tr>
              </Thead>
              <Tbody>
                {notes.map((note: Note) => (
                  <Tr key={note.id}>
                    <Td>{truncate(note.title)}</Td>
                    <Td>{note.date}</Td>
                    <Td>{truncate(note.description)}</Td>
                    <Td color={getPriorityColor(note.priority)}>{note.priority}</Td>
                    <Td>
                      <ButtonGroup>
                        {/* View button */}
                        <Tooltip label="View note" hasArrow>
                          <IconButton
                            aria-label="View note"
                            icon={<Icon as={FiEye} />}
                            variant="ghost"
                            colorScheme="blue"
                            onClick={() => {
                              setSelectedNote(note)
                              onOpen()
                            }}
                          />
                        </Tooltip>
                        {/* Delete button */}
                        <Tooltip label="Delete note" hasArrow>
                          <IconButton
                            aria-label="Delete note"
                            icon={<Icon as={FiTrash} />}
                            variant="ghost"
                            colorScheme="red"
                            onClick={() => {
                              setNotes(notes.filter(n => n.id !== note.id))
                            }}
                          />
                        </Tooltip>
                      </ButtonGroup>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableContainer>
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

      {/* Modal */}
      {selectedNote && (
        <Portal>
          <Modal isOpen={isOpen} onClose={onClose}>
            <ModalOverlay />
            <ModalContent>
              <ModalHeader>{selectedNote.title}</ModalHeader>
              <ModalCloseButton />
              <ModalBody>
                <FormControl>
                  <FormLabel>Note description</FormLabel>
                  <Textarea value={selectedNote.description} readOnly />
                </FormControl>

                <FormControl my={2}>
                  <FormLabel display="inline">Note priority:</FormLabel>
                  <Text display="inline" color={getPriorityColor(selectedNote.priority)} textTransform={'capitalize'} fontWeight={'bold'} fontSize={'lg'} mb={2}>
                    {selectedNote.priority}
                  </Text>
                </FormControl>

                <FormControl my={2}>
                  <FormLabel display="inline">Created at:</FormLabel>
                  <Text display="inline">{selectedNote.date}</Text>
                </FormControl>
              </ModalBody>

              <ModalFooter>
                <Button colorScheme='blue' mr={3} onClick={onClose}>
                  Close
                </Button>
                <Button
                  variant='ghost'
                  colorScheme='red'
                  onClick={() => {
                    setNotes(notes.filter(n => n.id !== selectedNote.id))
                    onClose()
                  }}
                >
                  Delete note
                </Button>
              </ModalFooter>
            </ModalContent>
          </Modal>
        </Portal>
      )}
    </Container>
  )
}

ReportingPage.getLayout = page => <Layout>{page}</Layout>

export default ReportingPage
