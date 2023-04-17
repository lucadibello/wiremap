import React, { useState } from 'react'
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  Edge,
} from 'reactflow'
import 'reactflow/dist/style.css'
import './Graph.module.css'
import { useDisclosure } from '@chakra-ui/react'
import NodeModal from './NodeModal'
import { NodeProps } from './types'
import { initialEdges, initialNodes } from './initial-data'

//function that returns a color based on the model of the device
const colorSwitch = (model: string) => {
  switch (model) {
    case 'firewall':
      return '#FF0000'
    case 'switch':
      return '#00FF00'
    case 'router':
      return '#0000FF'
    default:
      return '#000000'
  }
}

const ProviderFlow = () => {
  const [selectedNode, setSelectedNode] = useState<NodeProps | null>(null)
  const [edges, setEdges] = useState<Edge[]>(initialEdges)
  const [nodes, setNodes] = useState<NodeProps[]>(
    initialNodes.map(node => ({
      ...node,
      type: 'default',
      style: {
        background: colorSwitch(node.data.model),
        padding: '10px',
        borderRadius: '4px',
        color: '#FFF',
      },
    }))
  )

  // Modal controls
  const { isOpen, onOpen, onClose } = useDisclosure()


  const updateNode = (nodeId: string, newModel: string) => {
    const newNodes = nodes.map(node => {
      if (node.id === nodeId) {
        return {
          ...node,
          data: { ...node.data, model: newModel },
          style: {
            ...node.style,
            background: colorSwitch(newModel),
          },
        }
      }
      return node
    })
    setNodes(newNodes)
  }

  return (
    <div className="zoompanflow">
      <ReactFlowProvider>
        <div className="reactflow-wrapper" style={{ height: 1000 }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onConnect={(params) => setEdges(els => addEdge(params, els))}
            onNodeClick={(_, node) => {
              setSelectedNode(node)
              onOpen()
            }}
            fitView
          />
          <NodeModal
            isOpen={isOpen}
            node={selectedNode}
            onClose={onClose}
            updateNode={updateNode}
          />
        </div>
      </ReactFlowProvider>
    </div>
  )
}

export default ProviderFlow
