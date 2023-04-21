import React, { useEffect, useRef, useState } from 'react'
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverArrow,
  PopoverCloseButton,
  PopoverHeader,
  PopoverBody,
  Box,
  VStack,
  Text,
  useDisclosure,
  useColorMode,
} from '@chakra-ui/react'
import {
  DataSet,
  Network,
  NodeOptions,
  EdgeOptions,
  Data,
  IdType,
} from 'vis-network/standalone'
import 'vis-network/styles/vis-network.css'

interface Host {
  source_ip: string
  destination_ip: string
  protocol_name: string
  source_mac: string
  destination_mac: string
  destination_port: number | null
}

interface ProcessedHosts {
  nodes: DataSet<NodeOptions>
  edges: DataSet<EdgeOptions>
}

const processHosts = (
  hosts: Host[],
  colorMode: 'light' | 'dark'
): ProcessedHosts => {
  const nodes = new DataSet<NodeOptions>()
  const edges = new DataSet<EdgeOptions>()

  hosts.forEach(host => {
    const srcId = host.source_ip
    const dstId = host.destination_ip

    if (!nodes.get(srcId)) {
      nodes.add({
        id: srcId,
        label: srcId,
        font: {
          color: colorMode === 'dark' ? 'white' : 'black',
        },
      })
    }

    if (!nodes.get(dstId)) {
      nodes.add({
        id: dstId,
        label: dstId,
        font: {
          color: colorMode === 'dark' ? 'white' : 'black',
        },
      })
    }

    edges.add({
      from: srcId,
      to: dstId,
      label: host.protocol_name,
      arrows: 'to',
    })
  })

  return {
    nodes: nodes,
    edges: edges,
  }
}

interface NodeTooltipProps {
  host: Host | null
  isOpen: boolean
  onClose: () => void
  position: { x: number; y: number }
}

const NodeTooltip: React.FC<NodeTooltipProps> = ({
  host,
  isOpen,
  onClose,
  position,
}) => {
  if (!host) return null

  return (
    <Popover isOpen={isOpen} onClose={onClose} placement="top" gutter={10}>
      <PopoverTrigger>
        <Box
          position="absolute"
          left={position.x}
          top={position.y}
          zIndex={-1}
        />
      </PopoverTrigger>
      <PopoverContent zIndex={4} bg="blue.500" color="white" borderRadius="md">
        <PopoverArrow />
        <PopoverCloseButton />
        <PopoverHeader>Node Information</PopoverHeader>
        <PopoverBody>
          <VStack align="start" spacing={1}>
            <Text>
              <strong>IP:</strong> {host.source_ip}
            </Text>
            <Text>
              <strong>Source MAC:</strong> {host.source_mac}
            </Text>
            {host.destination_port && (
              <Text>
                <strong>Destination Port:</strong> {host.destination_port}
              </Text>
            )}

            {/* <Text>
              <strong>User Agent:</strong> {host.source_mac} (example)
            </Text> */}
          </VStack>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  )
}

const StarGraph: React.FC<{ hosts: Host[] }> = ({ hosts }) => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const networkRef = useRef<Network | null>(null)
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [hoveredHost, setHoveredHost] = useState<Host | null>(null)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })
  const { colorMode } = useColorMode()

  useEffect(() => {
    const { nodes, edges } = processHosts(hosts, colorMode)

    const data: Data = {
      nodes: nodes,
      edges: edges,
    }

    const options = {
      interaction: {
        hover: true,
      },
      nodes: {
        shape: 'dot',
      },
      edges: {
        font: {
          size: 12,
        },
      },
    }

    if (containerRef.current) {
      networkRef.current = new Network(containerRef.current, data, options)
    }

    if (networkRef.current) {
      networkRef.current.on(
        'hoverNode',
        (params: { node: any; pointer: { DOM: { x: number; y: number } } }) => {
          const nodeId: IdType | undefined = params.node
          if (nodeId) {
            const ip = nodeId as string
            const host = hosts.find(
              host => host.source_ip === ip || host.destination_ip === ip
            )
            if (host) {
              const isSource = host.source_ip === ip
              const hoveredHostInfo = {
                source_ip: ip,
                destination_ip: isSource ? host.destination_ip : host.source_ip,
                protocol_name: host.protocol_name,
                source_mac: isSource ? host.source_mac : host.destination_mac,
                destination_mac: isSource
                  ? host.destination_mac
                  : host.source_mac,
                destination_port: isSource ? host.destination_port : null,
              }

              setHoveredHost(hoveredHostInfo)
              setTooltipPosition(params.pointer.DOM)
              onOpen()
            }
          }
        }
      )

      networkRef.current.on('blurNode', () => {
        setHoveredHost(null)
        onClose()
      })
    }

    return () => {
      if (networkRef.current) {
        networkRef.current.off('hoverNode')
        networkRef.current.off('blurNode')
        networkRef.current.destroy()
      }
    }
  }, [hosts, colorMode, onOpen, onClose])

  return (
    <>
      {/* putting 90% height here makes the graph to resize when moving the resizable box */}
      <div ref={containerRef} style={{ width: '100%', height: '90%' }}></div>
      <NodeTooltip
        host={hoveredHost}
        isOpen={isOpen}
        onClose={onClose}
        position={tooltipPosition}
      />
    </>
  )
}

export default StarGraph

// import React, { useEffect, useRef, useState } from 'react'
// import {
//   Popover,
//   PopoverTrigger,
//   PopoverContent,
//   PopoverArrow,
//   PopoverCloseButton,
//   PopoverHeader,
//   PopoverBody,
//   Box,
//   VStack,
//   Text,
//   useDisclosure,
//   useColorMode,
// } from '@chakra-ui/react'
// import {
//   DataSet,
//   Network,
//   NodeOptions,
//   EdgeOptions,
//   Data,
//   IdType,
// } from 'vis-network/standalone'
// import 'vis-network/styles/vis-network.css'

// interface Host {
//   source_ip: string
//   destination_ip: string
//   protocol_name: string
//   source_mac: string
//   destination_mac: string
//   destination_port: number | null
// }

// interface ProcessedHosts {
//   nodes: DataSet<NodeOptions>
//   edges: DataSet<EdgeOptions>
// }

// const processHosts = async (
//   hosts: Host[],
//   colorMode: 'light' | 'dark'
// ): Promise<ProcessedHosts> => {
//   const nodes = new DataSet<NodeOptions>()
//   const edges = new DataSet<EdgeOptions>()

//   for (const host of hosts) {
//     const srcId = host.source_ip
//     const dstId = host.destination_ip

//     if (!nodes.get(srcId)) {
//       nodes.add({
//         id: srcId,
//         label: srcId,
//         font: {
//           color: colorMode === 'dark' ? 'white' : 'black',
//         },
//       })
//     }

//     if (!nodes.get(dstId)) {
//       nodes.add({
//         id: dstId,
//         label: dstId,
//         font: {
//           color: colorMode === 'dark' ? 'white' : 'black',
//         },
//       })
//     }

//     edges.add({
//       from: srcId,
//       to: dstId,
//       label: host.protocol_name,
//       arrows: 'to',
//     })

//     // Retrieve vendor information for source MAC address
//     try {
//       const macVendorResponse = await fetch(
//         `https://api.macvendors.com/${host.source_mac}`
//       )
//       const vendor = await macVendorResponse.text()

//       // Update node label with vendor information
//       const node = nodes.get(srcId)
//       if (node) {
//         node.label = `${srcId} (${vendor})`
//       }
//     } catch (error) {
//       console.error(`Error retrieving vendor information: ${error}`)
//     }
//   }

//   return {
//     nodes: nodes,
//     edges: edges,
//   }
// }

// interface NodeTooltipProps {
//   host: Host | null
//   isOpen: boolean
//   onClose: () => void
//   position: { x: number; y: number }
// }

// const NodeTooltip: React.FC<NodeTooltipProps> = ({
//   host,
//   isOpen,
//   onClose,
//   position,
// }) => {
//   if (!host) return null

//   return (
//     <Popover isOpen={isOpen} onClose={onClose} placement="top" gutter={10}>
//       <PopoverTrigger>
//         <Box
//           position="absolute"
//           left={position.x}
//           top={position.y}
//           zIndex={-1}
//         />
//       </PopoverTrigger>
//       <PopoverContent zIndex={4} bg="blue.500" color="white" borderRadius="md">
//         <PopoverArrow />
//         <PopoverCloseButton />
//         <PopoverHeader>Node Information

// </PopoverHeader>
//         <PopoverBody>
//           <VStack align="start" spacing={1}>
//             <Text>
//               <strong>IP:</strong> {host.source_ip}
//             </Text>
//             <Text>
//               <strong>Source MAC:</strong> {host.source_mac}
//             </Text>
//             {host.destination_port && (
//               <Text>
//                 <strong>Destination Port:</strong> {host.destination_port}
//               </Text>
//             )}
//             {host.source_mac && (
//               <Text>
//                 <strong>Vendor:</strong> {host.source_vendor || "N/A"}
//               </Text>
//             )}
//           </VStack>
//         </PopoverBody>
//       </PopoverContent>
//     </Popover>
//   )
// }
// const StarGraph: React.FC<{ hosts: Host[] }> = ({ hosts }) => {
// const containerRef = useRef<HTMLDivElement | null>(null)
// const networkRef = useRef<Network | null>(null)
// const { isOpen, onOpen, onClose } = useDisclosure()
// const [hoveredHost, setHoveredHost] = useState<Host | null>(null)
// const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })
// const { colorMode } = useColorMode()

// useEffect(() => {
// const processHostsAsync = async () => {
// const { nodes, edges } = await processHosts(hosts, colorMode)

//   const data: Data = {
//     nodes: nodes,
//     edges: edges,
//   }

//   const options = {
//     interaction: {
//       hover: true,
//     },
//     nodes: {
//       shape: 'dot',
//     },
//     edges: {
//       font: {
//         size: 12,
//       },
//     },
//   }

//   if (containerRef.current) {
//     networkRef.current = new Network(containerRef.current, data, options)
//   }

//   if (networkRef.current) {
//     networkRef.current.on(
//       'hoverNode',
//       (params: { node: any; pointer: { DOM: { x: number; y: number } } }) => {
//         const nodeId: IdType | undefined = params.node
//         if (nodeId) {
//           const ip = nodeId as string
//           const host = hosts.find(
//             host => host.source_ip === ip || host.destination_ip === ip
//           )
//           if (host) {
//             const isSource = host.source_ip === ip
//             const hoveredHostInfo = {
//               source_ip: ip,
//               destination_ip: isSource ? host.destination_ip : host.source_ip,
//               protocol_name: host.protocol_name,
//               source_mac: isSource ? host.source_mac : host.destination_mac,
//               destination_mac: isSource
//                 ? host.destination_mac
//                 : host.source_mac,
//               destination_port: isSource ? host.destination_port : null,
//               source_vendor: isSource ? host.source_vendor : null,
//             }

//             setHoveredHost(hoveredHostInfo)
//             setTooltipPosition(params.pointer.DOM)
//             onOpen()
//           }
//         }
//       }
//     )

//     networkRef.current.on('blurNode', () => {
//       setHoveredHost(null)
//       onClose()
//     })
//   }
// }
// processHostsAsync()

// return () => {
//   if (networkRef.current) {
//     networkRef.current.off('hoverNode')
//     networkRef.current.off('blurNode')
//     networkRef.current.destroy()
//   }
// }
// }, [hosts, colorMode, onOpen, onClose])

// return (
// <>
// <div ref={containerRef} style={{ width: '100%', height: '500px' }}></div>
// <NodeTooltip
// host={hoveredHost}
// isOpen={isOpen

// }
// onClose={onClose}
// position={tooltipPosition}
// />
// </>
// )
// }

// export default StarGraph
