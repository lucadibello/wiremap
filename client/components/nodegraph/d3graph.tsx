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
  Button,
  Flex,
  useMediaQuery,
  Link,
  HStack,
} from '@chakra-ui/react'
import {
  Network,
  EdgeOptions,
  IdType,
  Data,
  Edge,
} from 'vis-network/standalone'
import 'vis-network/styles/vis-network.css'
import 'vis-network/styles/vis-network.css'
import { Host } from '@/service/host/service'
import { NetworkGraphNode } from '@/service/networkgraph/service'
import { getPacketsByHost } from '@/service/host/host-service'
import NextLink from 'next/link'
import { css } from '@emotion/react'

interface BaseNode {
  id: string
  label: string
  group?: string
  x?: number
  y?: number
}

interface ExtendedNode extends BaseNode {
  shape: string
  icon: {
    face: string
    code: string
    size: number
    color: string
  }
  font: {
    color: string
    size: number
    face: string
  }
}

function isExtendedNode(node: BaseNode | ExtendedNode): node is ExtendedNode {
  return (node as ExtendedNode).shape !== undefined
}

interface ClusterPositions {
  [key: string]: {
    x: number
    y: number
  }
}

const calculateClusterPositions = (
  data: Data,
  radius: number
): ClusterPositions => {
  const clusters = new Set<string>(
    data.nodes.map((node: { group: any }) => node.group)
  )
  const angleStep = (2 * Math.PI) / clusters.size
  let currentAngle = 0

  const positions: ClusterPositions = {}

  clusters.forEach(cluster => {
    positions[cluster] = {
      x: radius * Math.cos(currentAngle),
      y: radius * Math.sin(currentAngle),
    }
    currentAngle += angleStep
  })

  return positions
}

const calculateNodePositions = (
  clusterPositions: ClusterPositions,
  nodes: (BaseNode | ExtendedNode)[],
  radius: number
): void => {
  const nodeCounts: { [key: string]: number } = {}
  const nodeDistances: { [key: string]: number } = {}

  nodes.forEach((node: BaseNode | ExtendedNode) => {
    if (isExtendedNode(node) && node.group !== undefined) {
      nodeCounts[node.group] = (nodeCounts[node.group] || 0) + 1
    }
  })

  nodes.forEach((node: BaseNode | ExtendedNode) => {
    if (isExtendedNode(node) && node.group !== undefined) {
      if (!nodeDistances[node.group]) {
        nodeDistances[node.group] = 0
      }
      const angleStep = ((2 * Math.PI) / nodeCounts[node.group]) * 2
      const currentAngle =
        angleStep * (nodeCounts[node.group] - 1) +
        nodeDistances[node.group] * angleStep

      node.x = clusterPositions[node.group].x + radius * Math.cos(currentAngle)
      node.y = clusterPositions[node.group].y + radius * Math.sin(currentAngle)

      nodeCounts[node.group] -= 1
      nodeDistances[node.group] += 1
    }
  })
}

const processGraph = (
  graph: NetworkGraphNode[],
  scanHosts: Host[],
  colorMode: 'light' | 'dark'
): Data => {
  const labelColor = colorMode === 'dark' ? '#ffffff' : '#2C5282'
  const clusterRadius = 300

  const nodes = graph.map(node => {
    const hostInfo = scanHosts.find(
      host => host.id.toString() === node.hostId.toString()
    )

    if (!hostInfo) {
      return {
        id: node.hostId,
        label: node.hostId,
      }
    }

    const ip = hostInfo.ip
    let color = ''
    let cluster = ''

    if (ip.startsWith('192.168.')) {
      color = 'orange'
      cluster = '192.168'
    } else if (ip.startsWith('10.')) {
      color = 'yellow'
      cluster = '10'
    } else if (ip.match(/^172\.(1[6-9]|2\d|3[01])\./)) {
      color = 'blue'
      cluster = '172.16-31'
    } else {
      color = 'grey'
      cluster = 'others'
    }

    return {
      id: node.hostId,
      label: `${hostInfo.ip}`,
      shape: 'icon',
      icon: {
        face: 'FontAwesome',
        code: '\uf108', // Changed to the computer icon
        size: 50,
        color: color, // Set the icon color based on the IP address
      },
      font: { color: labelColor },
      group: cluster,
    }
  })

  const edges = graph
    .flatMap(node =>
      node.links.map(link => {
        const fromHost = scanHosts.find(
          host => host.id.toString() === node.hostId.toString()
        )
        const toHost = scanHosts.find(
          host => host.id.toString() === link.hostId.toString()
        )

        if (!fromHost || !toHost) {
          return null
        }

        return {
          from: node.hostId,
          to: link.hostId,
          value: fromHost.packetsSent + toHost.packetsSent,
        }
      })
    )
    .filter(edge => edge !== null)
    .reduce((uniqueEdges: (Edge | null)[], edge: Edge | null) => {
      if (edge) {
        const isDuplicate = uniqueEdges.some(
          e =>
            (e && e.from === edge.from && e.to === edge.to) ||
            (e && e.from === edge.to && e.to === edge.from)
        )

        if (!isDuplicate) {
          uniqueEdges.push(edge)
        }
      }

      return uniqueEdges
    }, [] as (Edge | null)[])
    .filter(edge => edge !== null) as EdgeOptions[]

  const clusterPositions = calculateClusterPositions(
    { nodes, edges },
    clusterRadius
  )

  nodes.forEach((node: BaseNode | ExtendedNode) => {
    if (
      isExtendedNode(node) &&
      node.group !== undefined &&
      clusterPositions[node.group]
    ) {
      node.x = clusterPositions[node.group].x
      node.y = clusterPositions[node.group].y
    }
  })

  const nodeRadius = 80
  calculateNodePositions(clusterPositions, nodes, nodeRadius)

  return {
    nodes,
    edges,
  }
}

interface StarGraphProps {
  hosts: NetworkGraphNode[]
  scanId: number | undefined
  scanHosts: Host[]
  onUpdateTimeline: (data: any) => void
}

interface NodeTooltipProps {
  host: Host | null
  isOpen: boolean
  onClose: () => void
  position: { x: number; y: number }
  onUpdateTimelineClick: (hostId: string) => void
}

const NodeTooltip: React.FC<NodeTooltipProps> = ({
  host,
  isOpen,
  onClose,
  position,
  onUpdateTimelineClick,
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
        <PopoverHeader>Host Information</PopoverHeader>
        <PopoverBody>
          <VStack align="start" spacing={1}>
            <Text>
              <strong>IP:</strong> {host.ip}
            </Text>
            <Text>
              <strong>Source MAC:</strong> {host.mac}
            </Text>
            <Button
              size="sm"
              colorScheme="blue"
              onClick={() => onUpdateTimelineClick(host.id.toString())} // convert host.id to string
            >
              Update Timeline
            </Button>
          </VStack>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  )
}

const StarGraph: React.FC<StarGraphProps> = ({
  hosts,
  scanId,
  scanHosts,
  onUpdateTimeline,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const networkRef = useRef<Network | null>(null)
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [hoveredHost, setHoveredHost] = useState<Host | null>(null)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })
  const [selectedHostId, setSelectedHostId] = useState<string | undefined>()
  const [isMobile] = useMediaQuery('(max-width: 768px)')
  const [isClustered, setIsClustered] = useState(false)
  const [physicsEnabled, setPhysicsEnabled] = useState(false)
  const { colorMode } = useColorMode()
  const textColor = colorMode === 'dark' ? '#ffffff' : '#2C5282'
  const [previousCursors, setPreviousCursors] = useState<string[]>([])
  const [pageInfo, setPageInfo] = useState<{
    endCursor: string | null
    startCursor: string | null
    hasPreviousPage: boolean
    hasNextPage: boolean
  }>({
    endCursor: null,
    startCursor: null,
    hasPreviousPage: false,
    hasNextPage: false,
  })

  const handleUpdateTimelineClick = async (hostId: string) => {
    if (hostId && scanId !== undefined) {
      const packetsData = await getPacketsByHost({
        hostId: hostId,
        scanId: scanId,
        pagination: {
          after: null,
          first: 100,
        },
      })
      onUpdateTimeline(packetsData.packetsByHost)
      setPageInfo(packetsData.pageInfo)
      setPreviousCursors([packetsData.pageInfo.endCursor])
    }
  }

  const handlePrevPacketsClick = async () => {
    if (selectedHostId && pageInfo.hasPreviousPage && scanId !== undefined) {
      const newPreviousCursors = previousCursors.slice(0, -1)
      const afterCursor =
        newPreviousCursors[newPreviousCursors.length - 1] || null

      const packetsData = await getPacketsByHost({
        hostId: selectedHostId,
        scanId: scanId,
        pagination: {
          after: afterCursor,
          first: 100,
        },
      })
      onUpdateTimeline(packetsData.packetsByHost)
      setPageInfo(packetsData.pageInfo)
      setPreviousCursors(newPreviousCursors)
    }
  }

  const handleNextPacketsClick = async () => {
    if (selectedHostId && pageInfo.hasNextPage && scanId !== undefined) {
      const packetsData = await getPacketsByHost({
        hostId: selectedHostId,
        scanId: scanId,
        pagination: {
          after: pageInfo.endCursor,
          first: 100,
        },
      })

      onUpdateTimeline(packetsData.packetsByHost)
      setPageInfo(packetsData.pageInfo)
      setPreviousCursors([...previousCursors, packetsData.pageInfo.endCursor])
    }
  }

  function addClusterByGroup(networkInstance: Network) {
    // @ts-ignore
    networkInstance.clusterByGroup = function () {
      this.cluster({
        joinCondition: nodeOptions => {
          return nodeOptions.group
        },
      })
    }
  }

  const toggleClustering = () => {
    if (!networkRef.current) return

    if (isClustered) {
      networkRef.current.setData(processGraph(hosts, scanHosts, colorMode))
      setPhysicsEnabled(false)
    } else {
      networkRef.current.cluster({
        joinCondition: nodeOptions => {
          return nodeOptions.group
        },
        clusterNodeProperties: {
          borderWidth: 3,
          shape: 'icon',
          icon: {
            face: 'FontAwesome',
            code: '\uf109',
            size: 50,
          },
          font: {
            size: 18,
            color: textColor,
            face: 'FontAwesome',
          },
        },
      })
      setPhysicsEnabled(true)
    }

    setIsClustered(!isClustered)
  }

  useEffect(() => {
    const data = processGraph(hosts, scanHosts, colorMode)

    const options = {
      interaction: {
        hover: true,
      },
      layout: {
        improvedLayout: true,
      },
      nodes: {
        shape: 'icon',
        icon: {
          face: 'FontAwesome',
          code: '\uf109',
          size: 50,
          color: textColor,
        },
        font: {
          size: 18,
          color: textColor,
          face: 'FontAwesome',
        },
      },
      edges: {
        color: textColor, // Set edge color to be the same for all edges
        font: {
          size: 12,
        },
        scaling: {
          min: 1,
          max: 10,
          label: {
            enabled: false,
          },
          customScalingFunction: (
            min: number,
            max: number,
            total: number,
            value: number
          ) => {
            return (min + (max - min) * (value / total)) / 3000
          },
        },
      },
      physics: {
        enabled: physicsEnabled, // Enable physics to allow clustering
        solver: 'forceAtlas2Based',
        forceAtlas2Based: {
          gravitationalConstant: -50,
          springLength: 200,
        },
      },
    }

    if (containerRef.current) {
      networkRef.current = new Network(containerRef.current, data, options)
      addClusterByGroup(networkRef.current)

      networkRef.current.on('hoverNode', params => {
        const hostInfo = getHostInfo(params.node)

        if (hostInfo) {
          setHoveredHost(hostInfo)
          const canvasPos = networkRef.current!.canvasToDOM(
            params.pointer.canvas
          )
          setSelectedHostId(params.node)
          setTooltipPosition({ x: canvasPos.x, y: canvasPos.y })
          onOpen()
        }
      })

      networkRef.current.on('blurNode', () => {
        setHoveredHost(null)
        onClose()
      })
    }
    if (isClustered && networkRef.current) {
      networkRef.current.cluster({
        joinCondition: nodeOptions => {
          return nodeOptions.group
        },
        clusterNodeProperties: {
          borderWidth: 3,
          shape: 'icon',
          icon: {
            face: 'FontAwesome',
            code: '\uf109',
            size: 50,
          },
          font: {
            size: 18,
            color: textColor,
            face: 'FontAwesome',
          },
        },
      })
    }

    return () => {
      if (networkRef.current) {
        networkRef.current.destroy()
      }
    }
  }, [hosts, scanHosts, isClustered])

  useEffect(() => {
    if (networkRef.current) {
      networkRef.current.setOptions({
        physics: {
          enabled: physicsEnabled,
          solver: 'forceAtlas2Based',
          forceAtlas2Based: {
            gravitationalConstant: -50,
            springLength: 200,
          },
        },
      })
    }
  }, [physicsEnabled])

  const getHostInfo = (hostId: IdType): Host | undefined => {
    const hostInfo = scanHosts.find(
      host => host.id.toString() === hostId.toString()
    )
    return hostInfo
  }
  const getButtonStyles = (isMobile: any) => css`
    padding: ${isMobile ? '4px' : '8px'};
    font-size: ${isMobile ? '0.75rem' : '1rem'};
  `
  return (
    <>
      <Button
        position="absolute"
        top={2}
        left={2}
        zIndex={2}
        onClick={toggleClustering}
      >
        {isClustered ? 'Show Normal' : 'Show Clustered'}
      </Button>
      <HStack position="absolute" bottom={35} left={4} zIndex={2} spacing={4}>
        <Button
          isDisabled={!pageInfo.hasPreviousPage}
          onClick={handlePrevPacketsClick}
        >
          Previous Packets
        </Button>
        <Button
          //isDisabled={!pageInfo.hasNextPage}
          onClick={handleNextPacketsClick}
        >
          Next Packets
        </Button>
      </HStack>
      <Flex position="absolute" top={2} right={2} zIndex={2}>
        <NextLink href={`/hosts?hosts=${JSON.stringify(scanHosts)}`} passHref>
          <Link
            as="button"
            colorScheme="teal"
            size="sm"
            textDecoration="none"
            p={2}
            borderWidth={1}
            borderRadius="md"
            borderColor="teal.500"
            _hover={{
              backgroundColor: 'teal.500',
              color: 'white',
            }}
          >
            Hosts Table
          </Link>
        </NextLink>
        <NextLink
          href={`/hostsmap?hosts=${JSON.stringify(scanHosts)}`}
          passHref
        >
          <Link
            as="button"
            colorScheme="teal"
            size="sm"
            textDecoration="none"
            p={2}
            borderWidth={1}
            borderRadius="md"
            borderColor="teal.500"
            _hover={{
              backgroundColor: 'teal.500',
              color: 'white',
            }}
          >
            Hosts Map
          </Link>
        </NextLink>
      </Flex>

      <div ref={containerRef} style={{ width: '100%', height: '90%' }}></div>
      <NodeTooltip
        host={hoveredHost}
        isOpen={isOpen}
        onClose={onClose}
        position={tooltipPosition}
        onUpdateTimelineClick={handleUpdateTimelineClick}
      />
    </>
  )
}

export default StarGraph
