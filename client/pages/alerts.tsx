import React from 'react'
import { Box, Container } from '@chakra-ui/react'
import AlertsTab from '@/components/tabs/AlertsTab'
import { NextPageWithLayout } from './_app'
import Layout from '@/components/layouts/Layout'

const AlertsPage: NextPageWithLayout = () => {
  return (
    <Container maxW="container.lg" py={10}>
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        width="100%"
        px={{ base: '4', md: '8' }}
      >
        <AlertsTab />
      </Box>
    </Container>
  )
}

AlertsPage.getLayout = page => <Layout>{page}</Layout>

export default AlertsPage
