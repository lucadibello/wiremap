import { PaginatedResponse, client } from '@/lib/apollo'
import { FileUploadApiResponse, Scan, ScanWithHosts } from './service'
import { gql } from '@apollo/client'
import { uploadFile } from '@/lib/uploader'
import { NodeResponse } from '../service'

const getScan = async (scanId: number): Promise<ScanWithHosts> => {
  const { data } = await client.query<NodeResponse<ScanWithHosts>>({
    query: gql`
      query Node($nodeId: ID!) {
        node(id: $nodeId) {
          ... on Scan {
            id
            filename
            totalHosts
            totalPackets
            fileSize
            userID
            createdAt
            updatedAt
            deletedAt
            hosts {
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
    variables: {
      nodeId: scanId.toString(),
    },
  })

  return data.node
}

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

export { getScan, getScans, uploadPCAP, startScan }
