import { Host } from '@/service/host/service'
import { useRouter } from 'next/router'
import React, { useState, useEffect } from 'react'
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
  Marker,
} from 'react-simple-maps'
import { NextPageWithLayout } from './_app'
import Layout from '@/components/layouts/Layout'
import ip from 'ip'
import { ChakraProvider, CircularProgress, Box, Text } from '@chakra-ui/react'

const geoUrl = './features.json'

function isMulticast(ipAddress: any) {
  const multicastRangeStart = '224.0.0.0'
  const multicastRangeEnd = '239.255.255.255'
  return (
    ip.isEqual(ipAddress, multicastRangeStart) ||
    ip.isEqual(ipAddress, multicastRangeEnd) ||
    (ip.toLong(ipAddress) > ip.toLong(multicastRangeStart) &&
      ip.toLong(ipAddress) < ip.toLong(multicastRangeEnd))
  )
}

function isBroadcast(ipAddress: any) {
  return ipAddress.endsWith('.255')
}

function countFilteredHostsIPs(hosts: Host[]): number {
  let totalFilteredIps = 0

  for (const host of hosts) {
    // Filter out unwanted IPs
    if (
      !isMulticast(host.ip) &&
      !isBroadcast(host.ip) &&
      !(
        ip.isPrivate(host.ip) &&
        (host.ip.startsWith('10.') ||
          (ip.toLong(host.ip) >= ip.toLong('172.16.0.0') &&
            ip.toLong(host.ip) <= ip.toLong('172.31.255.255')))
      )
    ) {
      totalFilteredIps++
    }
  }

  return totalFilteredIps
}

const hostsmap: NextPageWithLayout = () => {
  const [markers, setMarkers] = useState<
    { name: string; coordinates: number[]; markerOffset: number }[]
  >([])
  const [loadingProgress, setLoadingProgress] = useState(0)

  const router = useRouter()

  const hosts: Host[] = router.query.hosts
    ? JSON.parse(router.query.hosts as string)
    : []

  useEffect(() => {
    const fetchMarkers = async () => {
      const newMarkers = []
      const totalFilteredIps = countFilteredHostsIPs(hosts)
      let processedFilteredIps = 0

      for (const host of hosts) {
        try {
          // Filter out unwanted IPs
          if (
            !isMulticast(host.ip) &&
            !isBroadcast(host.ip) &&
            !(
              ip.isPrivate(host.ip) &&
              (host.ip.startsWith('10.') ||
                (ip.toLong(host.ip) >= ip.toLong('172.16.0.0') &&
                  ip.toLong(host.ip) <= ip.toLong('172.31.255.255')))
            )
          ) {
            const response = await fetch(
              `https://geolocation-db.com/json/62d8d690-e7b8-11ed-8c81-cbb990727ab5/${host.ip}`
            )
            const data = await response.json()
            const coordinates = [data.longitude, data.latitude]
            if (!isNaN(data.longitude) && !isNaN(data.latitude)) {
              newMarkers.push({
                name: data.IPv4,
                coordinates,
                markerOffset: -4,
              })
            }

            // Update loading progress
            processedFilteredIps++
            setLoadingProgress((processedFilteredIps / totalFilteredIps) * 100)
          }
        } catch (error) {
          console.log(error)
        }
      }
      setMarkers(newMarkers)
    }
    fetchMarkers()
  }, [])

  return (
    <>
      <Box position="relative" display="inline-block">
        <CircularProgress
          value={loadingProgress}
          size="100px"
          thickness="10px"
          color="blue.500"
        />
        <Box
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
        >
          <Text fontSize="xl">{Math.round(loadingProgress)}%</Text>
        </Box>
      </Box>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 120,
          center: [0, 20],
        }}
      >
        <ZoomableGroup center={[0, 20]} zoom={1}>
          <Geographies geography={geoUrl}>
            {({ geographies }: any) =>
              geographies.map(
                (geo: { rsmKey: React.Key | null | undefined }) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#9898dc"
                    style={{
                      default: {
                        fill: '#98b7d2',
                      },
                      hover: {
                        fill: '#F53',
                      },
                      pressed: {
                        fill: '#E42',
                      },
                    }}
                    stroke="#D6D6DA"
                  />
                )
              )
            }
          </Geographies>

          {markers.map(({ name, coordinates, markerOffset }, index) => (
            <Marker
              key={index}
              coordinates={coordinates.slice(0, 2) as [number, number]}
            >
              <circle r={4} fill="#F00" stroke="#fff" strokeWidth={2} />
              <text
                textAnchor="middle"
                y={markerOffset}
                style={{ fontFamily: 'system-ui', fill: '#5D5A6D' }}
              >
                {name}
              </text>
            </Marker>
          ))}
        </ZoomableGroup>
      </ComposableMap>
    </>
  )
}

hostsmap.getLayout = page => <Layout>{page}</Layout>

export default hostsmap
