import { PaginatedResponse, client } from '@/lib/apollo'
import { Scan } from './service'
import { gql } from '@apollo/client'

const getScans = async (): Promise<Scan[]> => {
  const { data } = await client.query<PaginatedResponse<'scans', Scan>>({
    query: gql`
      query {
        scans {
          totalCount
          edges {
            node {
              fileSize
              filename
              createdAt
              deletedAt
              totalHosts
              totalPackets
              updatedAt
              id
            }
          }
        }
      }
    `,
  })

  return data.scans.edges.map(edge => edge.node)
}

export { getScans }
