import { useRouter } from 'next/router'
import React, { useState, useEffect } from 'react'
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
  Marker,
} from 'react-simple-maps'
import Layout from '@/components/layouts/Layout'
import ip from 'ip'
import { CircularProgress, Box, Text, useToast, Button, Flex, Heading, Icon, Link, useColorModeValue, HStack } from '@chakra-ui/react'
import { NextPageWithLayout } from '@/pages/_app'
import { getScan } from '@/service/scan/scan-service'
import { FiAlertCircle } from 'react-icons/fi'

const geoUrl = '/features.json'

type GeoMarker = {
  name: string,
  coordinates: number[],
  markerOffset: number
}

const isMulticast = (ipAddress: string): boolean => {
  const firstOctet = parseInt(ipAddress.split('.')[0], 10);
  return firstOctet >= 224 && firstOctet <= 239;
};

const isBroadcast = (ipAddress: string): boolean => {
  return ipAddress.endsWith('.255');
};

const isPrivate = (ipAddress: string): boolean => {
  return ip.isV4Format(ipAddress) && ip.isPrivate(ipAddress);
};


const HostsMapPage: NextPageWithLayout = () => {
  const [markers, setMarkers] = useState<GeoMarker[]>([])
  const [isLoadingScan, setIsLoadingScan] = useState<boolean>(false)
  const [hasError, setHasError] = useState<boolean>(false)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [foundHosts, setFoundHosts] = useState<number>(0)

  // Load required hooks
  const router = useRouter()
  const toast = useToast()

  // Load theme-compliant colors
  const textColor = useColorModeValue('black', 'white')

  // Extract scan id from path
  const scanIdFromUrl = parseInt(router.query.id as string)

  useEffect(() => {
    if (!scanIdFromUrl) {
      return
    }
    // Fetch scan hosts from API  
    setIsLoadingScan(true)
    getScan(scanIdFromUrl).then(scan => {
      // Now, filter only external IPs from the scan
      const filteredHosts = scan.hosts.filter(host => {
        // Skip ipv6 hosts
        if (!host.isIpv4 || host.ip === '0.0.0.0') {
          return false
        }

        // Filter out unwanted IPs
        return !(
          isMulticast(host.ip) ||
          isBroadcast(host.ip) ||
          (isPrivate(host.ip) && (ip.address() === '127.0.0.1' || !ip.isLoopback(host.ip)))
        );
      });
      // For each host, get the coordinates
      const geoMarkers: GeoMarker[] = []
      // Set loading progress to 0
      setLoadingProgress(0)
      setFoundHosts(0)

      // For each host, get the coordinates
      filteredHosts.forEach(async (host) => {
        try {
          const response = await fetch(
            `https://geolocation-db.com/json/62d8d690-e7b8-11ed-8c81-cbb990727ab5/${host.ip}`
          )
          const data = await response.json() as { IPv4: string, latitude: number, longitude: number }
          const coordinates = [data.longitude, data.latitude]
          if (!isNaN(data.longitude) && !isNaN(data.latitude)) {
            geoMarkers.push({
              name: data.IPv4,
              coordinates,
              markerOffset: -4,
            })
          }
          // Set found hosts
          setFoundHosts(foundHosts => foundHosts + 1)
          // Update loading progress
          setLoadingProgress(loadingProgress => loadingProgress + 100 / filteredHosts.length)
        } catch (error) {
          console.error(error)
        }
      })

      // Set markers
      setMarkers(geoMarkers)
    }).catch(error => {
      console.error(error)
      toast({
        title: "Error",
        description: "Could not load scan",
        status: "error",
        duration: 5000,
        isClosable: true,
      })
      setHasError(true)
    }).finally(() => {
      setIsLoadingScan(false)
    })
  }, [scanIdFromUrl, toast])

  if (isLoadingScan) {
    return (
      <Flex height="90vh" width="100%" alignItems="center" justifyContent="center">
        <CircularProgress isIndeterminate color="blue.500" />
      </Flex >
    )
  }

  if (hasError) {
    return (
      <Flex height="90vh" width="100%" alignItems="center" justifyContent="center" flexDir={"column"} gap={4}>
        <Icon as={FiAlertCircle} w={12} h={12} color="red.500" />

        <Heading fontSize="xl" fontWeight="bold" color={textColor}>
          An error occured while fetching the scan data. Please try again later.
        </Heading>

        <Link href="/scans">
          <Button colorScheme="blue">Go back to scans</Button>
        </Link>
      </Flex >
    )
  }

  return (
    <>
      <HStack>
        <Box position="relative" display="inline-block">
          <Box>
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
        </Box>
        <Box>
          <Text fontSize="xl" fontWeight="bold" color={textColor}>
            {foundHosts} host{foundHosts > 1 ? 's' : ''} found
          </Text>
        </Box>
      </HStack>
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

HostsMapPage.getLayout = page => <Layout>{page}</Layout>

export default HostsMapPage
