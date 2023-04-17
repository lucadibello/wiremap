import { getScans } from "@/service/scan/scan-service"
import { Scan } from "@/service/scan/service"
import { Box } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { NextPageWithLayout } from "../_app"
import Layout from "@/components/layouts/Layout"

/**
 * This page shows all scans that the user has done + the public scans
 */
const ScansPage: NextPageWithLayout = () => {
  const [scans, setScans] = useState<Scan[]>([])

  useEffect(() => {
    getScans()
      .then((scans) => setScans(scans))
      .catch((error) => console.error(error))
  }, [])

  return (
    <Box>
      <h1>Scans</h1>
      <p>Here you can see all your scans</p>

      <ul>
        {scans.map((scan) => (
          <li key={scan.id}>
            <h2>{JSON.stringify(scan)}</h2>
          </li>
        ))}
      </ul>
    </Box>
  )
}

ScansPage.getLayout = page => <Layout>{page}</Layout>

export default ScansPage