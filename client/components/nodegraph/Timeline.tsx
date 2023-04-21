// Timeline.tsx
// import React, { useEffect, useRef } from 'react'
// import { Timeline as VisTimeline } from 'vis-timeline/standalone'

// interface TimelineProps {
//   hosts: Host[]
// }

// const Timeline: React.FC<TimelineProps> = ({ hosts }) => {
//   const containerRef = useRef<HTMLDivElement | null>(null)
//   const timelineRef = useRef<VisTimeline | null>(null)

//   useEffect(() => {
//     const items = hosts.map(host => ({
//       id: host.id,
//       content: host.ip,
//       start: host.scan.created_at, // Replace this with the actual timestamp property from your host.scan object
//     }))

//     const options = {
//       // Configure timeline options here, refer to the vis-timeline documentation
//     }

//     if (containerRef.current) {
//       timelineRef.current = new VisTimeline(
//         containerRef.current,
//         items,
//         options
//       )
//     }

//     return () => {
//       if (timelineRef.current) {
//         timelineRef.current.destroy()
//       }
//     }
//   }, [hosts])

//   return (
//     <div ref={containerRef} style={{ width: '100%', height: '200px' }}></div>
//   )
// }

// export default Timeline
