// PacketTimeline.tsx
import { Box, BoxProps } from '@chakra-ui/react'
import React, { useEffect, useRef } from 'react'
import { Timeline as VisTimeline } from 'vis-timeline/standalone'
import { DataSet } from 'vis-network/standalone'
import { TimelineOptions } from 'vis-timeline'
import 'styles/PacketTimeline.module.css'

interface Packet {
  created_at: string
  destination_ip: string
  destination_mac: string
  destination_port: number
  is_ipv4: boolean
  packet_size_bytes: number
  protocol_name: string
  scan_id: string
  source_ip: string
  source_mac: string
  source_port: number
  transmission_timestamp: string
  _id: string
  _index: string
  _score: null
}

interface PacketTimelineProps {
  packets: Packet[]
}

const PacketTimeline: React.FC<PacketTimelineProps> = ({ packets }) => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const timelineRef = useRef<VisTimeline | null>(null)

  //   const containerStyles: BoxProps = {
  //     width: '100%',
  //     height: { base: '200px', md: '300px', lg: '400px' },
  //     borderWidth: 1,
  //     borderColor: { base: 'gray.300', md: 'gray.500' },
  //     borderRadius: 'md',
  //     overflow: 'hidden',
  //   }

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

  const getGroupID = (packet: Packet) => {
    return `${packet.protocol_name}-${packet.source_ip}-${packet.destination_ip}`
  }

  useEffect(() => {
    const items = packets.map(packet => {
      const uniqueId = `${packet.source_ip}-${packet.destination_ip}-${packet.transmission_timestamp}`
      return {
        id: uniqueId,
        content: `${packet.source_ip} -> ${packet.destination_ip}`,
        start: packet.transmission_timestamp,
        group: getGroupID(packet),
        title: `Packet size: ${packet.packet_size_bytes} bytes<br>Source Port: ${packet.source_port}<br>Destination Port: ${packet.destination_port}`,
      }
    })

    const groups = new DataSet(
      Array.from(new Set(packets.map(packet => getGroupID(packet)))).map(id => {
        const [protocol, source_ip, destination_ip] = id.split('-')
        return {
          id: id,
          content: `${protocol} (${source_ip} -> ${destination_ip})`,
        }
      })
    )

    // ...

    const options: TimelineOptions = {
      groupOrder: 'content',
      stack: false, // Set to 'false' to disable stacking of items
      margin: {
        item: 10, // Margin between items
        axis: 5, // Margin between items and the time axis
      },
      zoomMin: 1000, // Set minimum zoom to 1 second
      zoomMax: 1000 * 60 * 60 * 24 * 31 * 12, // Set maximum zoom to 1 year
      tooltip: {
        followMouse: true,
        overflowMethod: 'cap',
      },
    }
    if (containerRef.current) {
      timelineRef.current = new VisTimeline(
        containerRef.current,
        items,
        groups,
        options
      )
    }

    return () => {
      if (timelineRef.current) {
        timelineRef.current.destroy()
      }
    }
  }, [packets])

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

export default PacketTimeline
