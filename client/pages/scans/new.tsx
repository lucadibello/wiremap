import PcapDropzone from '@/components/PcapDropzone'
import { startScan, uploadPCAP } from '@/service/scan/scan-service'
import { Box, Button, Flex, HStack, Text, useToast } from '@chakra-ui/react'
import { useState } from 'react'
import { NextPageWithLayout } from '../_app'
import Layout from '@/components/layouts/Layout'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'

/**
 * This page allows the user to upload a PCAP file and start a new scan
 */
const NewScanPage: NextPageWithLayout = () => {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<string[]>([])
  const [fileId, setFileId] = useState<string | null>(null)

  // Load session data
  const { data } = useSession()

  // Load toasts
  const toast = useToast()

  const router = useRouter()

  const commitFile = async () => {
    // Start challenge
    if (!file) {
      throw new Error('No file selected')
    }
    if (!data?.accessToken) {
      throw new Error('No access token set, please log in')
    }

    setLoading(true)
    setErrors([])
    setFileId(null)

    // Upload file to server
    uploadPCAP(file, data.accessToken, p => {
      // Update progress
      console.log('Progress', p)
    })
      .then(fileId => {
        // Set file id
        setFileId(fileId)
      })
      .catch((errors: string[]) => {
        setErrors(errors)
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const commitScan = async () => {
    if (!fileId) {
      throw new Error('No file selected')
    }

    // Start scan
    startScan(fileId)
      .then(scanId => {
        console.log('Scan done', scanId)

        // Navigate back to scans page after the scan is completed
        router.push('/scans')
      })
      .catch((errors: string[]) => {
        console.warn('Scan failed', errors)
      })
  }

  return (
    <Flex direction="column" align="center" justify="center" h="100vh">
      <Box textAlign={'center'}>
        <Text fontSize="4xl">Drop your PCAP file here!</Text>
        <Text fontSize="2xl">We will analyze it and show you the results</Text>
        <br />
        <PcapDropzone
          file={file}
          onDrop={setFile}
          onError={error => {
            toast({
              title: 'Dropzone error',
              description: error.message,
              status: 'error',
              duration: 5000,
              isClosable: true,
            })
          }}
        />

        <br />
        {file && (
          <HStack justifyContent={'center'}>
            <Button isLoading={loading} colorScheme="blue" onClick={commitFile}>
              Start scan
            </Button>
            <Button
              colorScheme="red"
              onClick={() => {
                setFile(null)
                setErrors([])
              }}
            >
              Cancel
            </Button>
          </HStack>
        )}

        <br />
        {errors.length > 0 ? (
          <Box>
            <Text fontSize="xl">Errors:</Text>
            <ul>
              {errors.map((error, idx) => (
                <li key={idx}>{error}</li>
              ))}
            </ul>
          </Box>
        ) : (
          <Box>
            {fileId && (
              <>
                <Text fontSize="xl">
                  File uploaded successfully! File ID: {fileId}
                </Text>

                <Button colorScheme="blue" onClick={commitScan}>
                  Start scan
                </Button>
              </>
            )}
          </Box>
        )}
      </Box>
    </Flex>
  )
}

NewScanPage.getLayout = page => <Layout>{page}</Layout>

export default NewScanPage
