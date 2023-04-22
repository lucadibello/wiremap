import { PaginatedResponse, client } from '@/lib/apollo'
import { FileUploadApiResponse, Host } from './service'
import { gql } from '@apollo/client'
import { uploadFile } from '@/lib/uploader'

const getHosts = async (): Promise<Host[]> => {
  const { data } = await client.query<PaginatedResponse<'hosts', Host>>({
    query: gql`
      query {
        hosts {
          totalCount
          edges {
            node {
              id
              isIpv4
              ip
              mac
              packetsSent
            }
          }
        }
      }
    `,
  })

  return data.hosts.edges.map(edge => edge.node)
}

export { getHosts }
