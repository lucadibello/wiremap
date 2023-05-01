//UDP, TCP ,IPV4, IPV6 version of timeline
import { Box, BoxProps } from '@chakra-ui/react'
import React, { useEffect, useRef } from 'react'
import { Timeline as VisTimeline } from 'vis-timeline/standalone'
import { DataSet } from 'vis-network/standalone'
import { TimelineOptions } from 'vis-timeline'
import 'styles/PacketTimeline.module.css'
import { Packet } from '@/service/packet/service'

const HostTimeline = ({ packetsData }: { packetsData: Packet[] }) => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const timelineRef = useRef<VisTimeline | null>(null)

  const containerStyles: BoxProps = {
    width: '100%',
    height: '100%',
    borderWidth: 1,
    borderColor: { base: 'gray.300', md: 'gray.500' },
    borderRadius: 'md',
    overflow: 'hidden',
  }

  const innerTimelineStyles = `
      .timeline-container .vis-timeline {
        border: none;
        background-color: white;
      }

      .timeline-container .vis-time-axis .vis-text {
        font-size: 0.8rem;
        color: #333;
      }

      .timeline-container .vis-item .vis-item-content {
        background-color: #3182ce;
        color: white;
        border: none;
        border-radius: 3px;
        padding: 0.2rem 0.4rem;
      }

      .timeline-container .vis-item.vis-point .vis-item-content {
        background-color: #3182ce;
        border: none;
        border-radius: 50%;
        padding: 0;
      }

      .timeline-container .vis-item.vis-background {
        background-color: #edf2f7;
        border: none;
      }
    `

  useEffect(() => {
    const groups = [
      { id: 1, content: 'IPv4 TCP' },
      { id: 2, content: 'IPv4 UDP' },
      { id: 3, content: 'IPv6 TCP' },
      { id: 4, content: 'IPv6 UDP' },
    ]

    if (!packetsData) {
      return
    }

    const items = packetsData.map((packet: Packet, index: number) => {
      let groupId = 0
      if (packet.is_ipv4 && packet.protocol_name === 'TCP') groupId = 1
      if (packet.is_ipv4 && packet.protocol_name === 'UDP') groupId = 2
      if (!packet.is_ipv4 && packet.protocol_name === 'TCP') groupId = 3
      if (!packet.is_ipv4 && packet.protocol_name === 'UDP') groupId = 4

      return {
        id: index,
        group: groupId,
        content: `${packet.source_ip} (${packet.source_mac}) -> ${packet.destination_ip} (${packet.destination_mac})`,
        start: new Date(packet.transmission_timestamp),
        style: packet.is_ipv4
          ? 'background-color: #3182ce; color: white;'
          : 'background-color: #9f7aea; color: white;',
      }
    })

    const options: TimelineOptions = {
      groupOrder: 'content',
      stack: false,
      margin: {
        item: 10,
        axis: 5,
      },
      zoomMin: 1000,
      zoomMax: 1000 * 60 * 60 * 24 * 31 * 12,
      tooltip: {
        followMouse: true,
        overflowMethod: 'cap',
      },
    }
    if (containerRef.current) {
      timelineRef.current = new VisTimeline(
        containerRef.current,
        new DataSet(items),
        new DataSet(groups),
        options
      )
    }

    return () => {
      if (timelineRef.current) {
        timelineRef.current.destroy()
      }
    }
  }, [packetsData])

  return (
    <>
      <style>{innerTimelineStyles}</style>
      <Box
        ref={containerRef}
        className="timeline-container"
        {...containerStyles}
      />
    </>
  )
}

export default HostTimeline

//combinations of protocol_name, source_ip, destination_ip, source_port, and destination_port
// import { Box, BoxProps } from '@chakra-ui/react'
// import React, { useEffect, useRef } from 'react'
// import { Timeline as VisTimeline } from 'vis-timeline/standalone'
// import { DataSet } from 'vis-network/standalone'
// import { TimelineOptions } from 'vis-timeline'
// import 'styles/PacketTimeline.module.css'
// import { Host } from '@/service/host/service'
// import { Packet } from '@/service/packet/service'

// const HostTimeline = ({ packetsData }: { packetsData: Packet[] }) => {
//   const containerRef = useRef<HTMLDivElement | null>(null)
//   const timelineRef = useRef<VisTimeline | null>(null)

//   const containerStyles: BoxProps = {
//     width: '100%',
//     height: '100%',
//     borderWidth: 1,
//     borderColor: { base: 'gray.300', md: 'gray.500' },
//     borderRadius: 'md',
//     overflow: 'hidden',
//   }

//   const innerTimelineStyles = `
//         .timeline-container .vis-timeline {
//           border: none;
//           background-color: white;
//         }

//         .timeline-container .vis-time-axis .vis-text {
//           font-size: 0.8rem;
//           color: #333;
//         }

//         .timeline-container .vis-item .vis-item-content {
//           background-color: #3182ce;
//           color: white;
//           border: none;
//           border-radius: 3px;
//           padding: 0.2rem 0.4rem;
//         }

//         .timeline-container .vis-item.vis-point .vis-item-content {
//           background-color: #3182ce;
//           border: none;
//           border-radius: 50%;
//           padding: 0;
//         }

//         .timeline-container .vis-item.vis-background {
//           background-color: #edf2f7;
//           border: none;
//         }
//       `

//   useEffect(() => {
//     // Create groups based on unique combinations of protocol_name, source_ip, destination_ip, source_port, and destination_port
//     const groupSet = new Set()
//     packetsData.forEach((packet: Packet) => {
//       groupSet.add(
//         `${packet.protocol_name} - ${packet.source_ip}:${packet.source_port} -> ${packet.destination_ip}:${packet.destination_port}`
//       )
//     })

//     const groups = Array.from(groupSet).map((group, index) => {
//       return { id: index, content: group }
//     })

//     if (!packetsData) {
//       return
//     }

//     const items = packetsData.map((packet: Packet, index: number) => {
//       // Find the group index for the current packet
//       const groupId = groups.findIndex(
//         group =>
//           group.content ===
//           `${packet.protocol_name} - ${packet.source_ip}:${packet.source_port} -> ${packet.destination_ip}:${packet.destination_port}`
//       )

//       return {
//         id: index,
//         group: groupId,
//         content: `${packet.source_ip} (${packet.source_mac}) -> ${packet.destination_ip} (${packet.destination_mac})`,
//         start: new Date(packet.transmission_timestamp),
//         // Add custom styling based on the packet attributes
//         style: packet.is_ipv4
//           ? 'background-color: #3182ce; color: white;'
//           : 'background-color: #9f7aea; color: white;',
//       }
//     })

//     const options: TimelineOptions = {
//       groupOrder: 'content',
//       stack: false,
//       margin: {
//         item: 10,
//         axis: 5,
//       },
//       zoomMin: 1000,
//       zoomMax: 1000 * 60 * 60 * 24 * 31 * 12,
//       tooltip: {
//         followMouse: true,
//         overflowMethod: 'cap',
//       },
//     }

//     if (containerRef.current) {
//       timelineRef.current = new VisTimeline(
//         containerRef.current,
//         new DataSet(items),
//         new DataSet(groups),
//         options
//       )
//     }

//     return () => {
//       if (timelineRef.current) {
//         timelineRef.current.destroy()
//       }
//     }
//   }, [packetsData])

//   return (
//     <>
//       <style>{innerTimelineStyles}</style>
//       <Box
//         ref={containerRef}
//         className="timeline-container"
//         {...containerStyles}
//       />
//     </>
//   )
// }

// export default HostTimeline
