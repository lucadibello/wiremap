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

const geoUrl = './features.json'

const hostsmap: NextPageWithLayout = () => {
  const [markers, setMarkers] = useState<
    { name: string; coordinates: number[]; markerOffset: number }[]
  >([])

  const router = useRouter()

  const hosts: Host[] = router.query.hosts
    ? JSON.parse(router.query.hosts as string)
    : []

  useEffect(() => {
    const fetchMarkers = async () => {
      const newMarkers = []
      for (const host of hosts) {
        try {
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
        } catch (error) {
          console.log(error)
        }
      }
      setMarkers(newMarkers)
    }
    fetchMarkers()
  }, [])

  return (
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
            geographies.map((geo: { rsmKey: React.Key | null | undefined }) => (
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
            ))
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
  )
}

hostsmap.getLayout = page => <Layout>{page}</Layout>

export default hostsmap
