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
  Badge,
} from '@chakra-ui/react'
import { NodeProps } from './types'

interface NodeModalProps {
  isOpen: boolean
  node: NodeProps | null
  onClose: () => void
}

const NodeModal = ({ isOpen, node, onClose }: NodeModalProps) => {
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
        </ModalBody>
        <ModalFooter>
          <Button colorScheme="blue" mr={3} onClick={onClose}>
            Close
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default NodeModal
