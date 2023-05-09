import { PaginatedResponse, client } from '@/lib/apollo'
import { FileUploadApiResponse, Scan } from './service'
import { gql } from '@apollo/client'
import { uploadFile } from '@/lib/uploader'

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

const getScansWithHosts = async (): Promise<Scan[]> => {
  const { data } = await client.query<PaginatedResponse<'scans', Scan>>({
    query: gql`
      query {
        scans {
          edges {
            node {
              id
              filename
              totalHosts
              totalPackets
              fileSize
              createdAt
              updatedAt
              deletedAt
              hosts {
                id
                ip
                isIpv4
                mac
                packetsSent
              }
            }
          }
        }
      }
    `,
  })

  return data.scans.edges.map(edge => edge.node)
}

const startUploadChallenge = async (): Promise<URL> => {
  // Send mutation
  const { data } = await client.mutate<{ startUploadChallenge: URL }>({
    mutation: gql`
      mutation {
        startUploadChallenge
      }
    `,
  })

  // Ensure we have a URL
  if (data && data.startUploadChallenge) {
    return Promise.resolve(new URL(data.startUploadChallenge))
  } else {
    return Promise.reject()
  }
}

const uploadPCAP = async (
  file: File,
  accessToken: string,
  onProgress?: (_ev: ProgressEvent<EventTarget>) => void
): Promise<string> => {
  // Start the upload challenge to get a signed URL
  return startUploadChallenge().then(async url => {
    // Upload the file to the signed URL
    const response = await uploadFile(
      url.toString(),
      accessToken,
      file,
      onProgress
    )

    // Ensure we have a response
    if (!response) {
      return Promise.reject()
    }

    // Parse response as JSON
    const json = (await JSON.parse(response.response)) as FileUploadApiResponse

    // Return the file ID
    if (json && json.success) {
      return Promise.resolve(json.data.file_id)
    } else {
      return Promise.reject(json.errors)
    }
  })
}

const startScan = async (fileId: string): Promise<number> => {
  const { data } = await client.mutate<{ startScan: number }>({
    mutation: gql`
      mutation ($fileId: String!) {
        startScan(fileId: $fileId)
      }
    `,
    variables: {
      fileId,
    },
  })

  console.log(data)

  if (data && data.startScan) {
    return Promise.resolve(data.startScan)
  } else {
    return Promise.reject()
  }
}

export { getScans, uploadPCAP, startScan, getScansWithHosts }
