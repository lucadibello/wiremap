import { Card, CardHeader, Heading, CardBody, Stack, StackDivider, Box, Text, Badge, Progress } from "@chakra-ui/react"

interface RealtimeScanReportProps {
  isUploadingDone: boolean
  isScanningDone: boolean
  uploadProgress: number
}

const RealtimeScanProgress = ({ isUploadingDone, isScanningDone, uploadProgress }: RealtimeScanReportProps) => {
  return (
    <Card>
      <CardHeader>
        <Heading size='md'>Real-time scan report</Heading>
      </CardHeader>

      <CardBody>
        <Stack divider={<StackDivider />} spacing='4'>
          <Box>
            <Heading size='xs' textTransform='uppercase'>
              File uploading
            </Heading>
            <Text pt='2' pb='2' fontSize='sm'>
              The file is being uploaded to the server.
            </Text>

            {isUploadingDone ? (
              <Badge colorScheme='green'>Success</Badge>
            ) : (
              <Progress colorScheme='green' size='lg' value={uploadProgress * 100} />
            )}
          </Box>
          <Box>
            <Heading size='xs' textTransform='uppercase'>
              File scanning, analysis, and indexing
            </Heading>
            <Text pt='2' pb='2' fontSize='sm'>
              The file is being analyzed by Wiremap.
            </Text>

            {isUploadingDone ? (
              <>
                {isScanningDone ? (
                  <Badge colorScheme='green'>Success</Badge>
                ) : (
                  <>
                    <Progress colorScheme='green' size='lg' isIndeterminate />
                    <Text pt='2' fontSize='sm'>
                      This process can take a while, please be patient.
                    </Text>
                  </>
                )}  </>
            ) : (
              <Badge colorScheme='gray'>Waiting...</Badge>
            )}
          </Box>

          {isUploadingDone && isScanningDone && (
            <Box>
              <Badge colorScheme='purple'>Scan completed</Badge>
              <Text pt='2' fontSize='sm'>
                The scan is complete, you will be redirected to the scan report in a few seconds.
              </Text>
            </Box>
          )}
        </Stack>

      </CardBody>
    </Card>
  )
}


export default RealtimeScanProgress