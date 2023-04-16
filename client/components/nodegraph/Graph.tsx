import React, { useCallback, useEffect, useState } from 'react'
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection,
  Edge,
} from 'reactflow'
import 'reactflow/dist/style.css'
import './Graph.module.css'
import { useDisclosure } from '@chakra-ui/react'
import NodeModal from './NodeModal'
import { NodeData, NodeProps } from './types'
import initialNodes from './InitialNodes'
import initialEdges from './InitialEdges'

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
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [selectedNode, setSelectedNode] = useState<NodeProps | null>(null)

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
  const [edges, setEdges] = useState<Edge[]>(initialEdges)

  const onConnect = useCallback(
    (params: Edge | Connection) => setEdges(els => addEdge(params, els)),
    []
  )

  const onNodeClick = (event: React.MouseEvent, node: NodeProps) => {
    setSelectedNode(node)
    onOpen()
  }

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
            onConnect={onConnect}
            onNodeClick={onNodeClick}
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
