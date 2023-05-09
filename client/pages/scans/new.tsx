import PcapDropzone from '@/components/PcapDropzone'
import { startScan, uploadPCAP } from '@/service/scan/scan-service'
import { Box, Button, Flex, HStack, Text, useToast } from '@chakra-ui/react'
import { useState } from 'react'
import { NextPageWithLayout } from '../_app'
import Layout from '@/components/layouts/Layout'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'
import RealtimeScanProgress from '@/components/scan/RealTimeProgress'

/**
 * This page allows the user to upload a PCAP file and start a new scan
 */
const NewScanPage: NextPageWithLayout = () => {
  const [file, setFile] = useState<File | null>(null)

  const [isBusy, setIsBusy] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [hasUploaded, setHasUploaded] = useState(false)
  const [isScanning, setIsScanning] = useState(false)

  const [errors, setErrors] = useState<string[]>([])
  const [uploadProgress, setUploadProgress] = useState<number>(0)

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

    setIsBusy(true)
    setIsUploading(true)
    setErrors([])

    // Upload file to server
    uploadPCAP(file, data.accessToken, p => {
      // Compute percentage
      setUploadProgress(p.loaded / p.total)
    })
      .then(fileId => {
        // If the scan is not started yet, start it
        setHasUploaded(true)
        setErrors([])
        setIsScanning(true)

        // Start scan
        startScan(fileId)
          .then(() => {
            // Navigate back to scans page after the scan is completed
            router.push('/scans', undefined, { shallow: false })
          })
          .catch((errors: string[]) => {
            console.warn('Scan failed', errors)
            toast({
              title: 'Scan failed',
              description: errors.join('\n'),
              status: 'error',
              duration: 5000,
              isClosable: true,
            })
          }).finally(() => {
            console.log('Scan finished')
            setIsScanning(false)
          })
      })
      .catch((errors: string[]) => {
        setErrors(errors)
      })
      .finally(() => {
        setIsUploading(false)
      })
  }


  return (
    <Flex direction="column" align="center" justify="center" h="100vh">
      <Box textAlign={'center'}>

        {!isBusy ? (
          <>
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
            <>
              {file && (
                <HStack justifyContent={'center'}>
                  {errors.length == 0 && (
                    <Button isLoading={isUploading} colorScheme="blue" onClick={commitFile}>
                      Upload file and scan scan
                    </Button>
                  )}
                  <Button
                    colorScheme="red"
                    onClick={() => {
                      setFile(null)
                      setErrors([])
                    }}
                  >
                    Remove file
                  </Button>
                </HStack>
              )}
            </>
            <br />
          </>
        ) : (
          <>
            <Text fontSize="2xl">You will be redirected to the scans page automatically.</Text>
            <br />

            <Box>
              <RealtimeScanProgress
                isUploadingDone={!isUploading}
                isScanningDone={hasUploaded && !isUploading && !isScanning}
                uploadProgress={uploadProgress}
              />
            </Box>
          </>
        )}

        <br />
        {errors.length > 0 && (
          <Box>
            <Text fontSize="xl">Errors:</Text>
            <ul>
              {errors.map((error, idx) => (
                <li key={idx}>{error}</li>
              ))}
            </ul>
          </Box>
        )}
      </Box>
    </Flex>
  )
}

NewScanPage.getLayout = page => <Layout>{page}</Layout>

export default NewScanPage
