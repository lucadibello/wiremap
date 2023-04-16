import React from 'react'
import {
  Box,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  VStack,
  Spacer,
  IconButton,
  Heading,
} from '@chakra-ui/react'
import { CloseIcon } from '@chakra-ui/icons'

interface AppAlert {
  id: number
  type: 'error' | 'warning' | 'info' | 'success'
  title: string
  description: string
}

const alerts: AppAlert[] = [
  {
    id: 1,
    type: 'error',
    title: 'Error',
    description: 'An error occurred while connecting to the server.',
  },
  {
    id: 2,
    type: 'warning',
    title: 'Warning',
    description: 'A configuration file is missing.',
  },
  {
    id: 3,
    type: 'info',
    title: 'Info',
    description: 'New updates are available.',
  },
  {
    id: 4,
    type: 'success',
    title: 'Success',
    description: 'The scan has been completed successfully.',
  },

  {
    id: 5,
    type: 'error',
    title: 'Error',
    description: 'An error occurred while connecting to the server.',
  },
  {
    id: 6,
    type: 'warning',
    title: 'Warning',
    description: 'A configuration file is missing.',
  },
  {
    id: 7,
    type: 'info',
    title: 'Info',
    description: 'New updates are available.',
  },
  {
    id: 8,
    type: 'success',
    title: 'Success',
    description: 'The scan has been completed successfully.',
  },
  {
    id: 9,
    type: 'error',
    title: 'Error',
    description: 'An error occurred while connecting to the server.',
  },
  {
    id: 10,
    type: 'warning',
    title: 'Warning',
    description: 'A configuration file is missing.',
  },
]

const AlertsTab = () => {
  const [visibleAlerts, setVisibleAlerts] = React.useState(alerts)

  const handleClose = (id: number) => {
    setVisibleAlerts(visibleAlerts.filter(alert => alert.id !== id))
  }

  return (
    <VStack spacing={6} width="100%">
      <Heading as="h2" size="lg">
        List of Alerts
      </Heading>
      <VStack spacing={4} width="100%" alignItems="start">
        {visibleAlerts.map(alert => (
          <Box key={alert.id} width="100%">
            <Alert
              status={alert.type}
              flexDirection="row"
              justifyContent="space-between"
            >
              <Box>
                <AlertIcon />
                <AlertTitle mr={2}>{alert.title}</AlertTitle>
                <AlertDescription>{alert.description}</AlertDescription>
              </Box>
              <Spacer />
              <IconButton
                aria-label="Close alert"
                size="sm"
                icon={<CloseIcon />}
                onClick={() => handleClose(alert.id)}
              />
            </Alert>
          </Box>
        ))}
      </VStack>
    </VStack>
  )
}

export default AlertsTab
