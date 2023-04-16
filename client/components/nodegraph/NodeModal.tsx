import {
  Text,
  Button,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  HStack,
  Select,
} from '@chakra-ui/react'
import { NodeProps } from './types'
import { useState, useEffect } from 'react'

interface NodeModalProps {
  isOpen: boolean
  node: NodeProps | null
  onClose: () => void
  updateNode: (nodeId: string, newModel: string) => void
}

const NodeModal = ({ isOpen, node, onClose, updateNode }: NodeModalProps) => {
  const [selectedModel, setSelectedModel] = useState(
    node?.data.model || 'device'
  )

  useEffect(() => {
    setSelectedModel(node?.data.model || 'device')
  }, [node])

  const handleModelChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedModel(event.target.value)
  }

  const handleUpdateClick = () => {
    if (node) {
      updateNode(node.id, selectedModel)
      onClose()
    }
  }

  if (!node) return null

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{node.data.label}</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <HStack>
            <Text fontWeight={'bold'}>Id:</Text>
            <Text>{node.id}</Text>
          </HStack>
          <HStack>
            <Text fontWeight={'bold'}>Model:</Text>
            <Text>{node.data.model}</Text>
          </HStack>
          <HStack>
            <Text fontWeight={'bold'}>Mac address:</Text>
            <Text>{node.data.mac}</Text>
          </HStack>
          <HStack>
            <Text fontWeight={'bold'}>Model:</Text>
            <Select value={selectedModel} onChange={handleModelChange}>
              <option value="firewall">Firewall</option>
              <option value="router">Router</option>
              <option value="device">Device</option>
            </Select>
          </HStack>
          <HStack>
            <Text fontWeight={'bold'}>Packets Received:</Text>
            <Text>{node.data.packetsReceived}</Text>
          </HStack>
          <HStack>
            <Text fontWeight={'bold'}>Packets Sent:</Text>
            <Text>{node.data.packetsSent}</Text>
          </HStack>
        </ModalBody>
        <ModalFooter>
          <Button colorScheme="green" mr={3} onClick={handleUpdateClick}>
            Update
          </Button>
          <Button colorScheme="blue" mr={3} onClick={onClose}>
            Close
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default NodeModal
