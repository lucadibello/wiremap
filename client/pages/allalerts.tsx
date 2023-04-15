// pages/AllAlertsPage.tsx
import React from 'react'
import { Box, Container } from '@chakra-ui/react'
import Navbar from '@/components/navbar'
import AlertsTab from '@/components/tabs/AlertsTab'
import Footer from '@/components/Footer'

const AllAlertsPage = () => {
  return (
    <>
      <Navbar />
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
      <Footer />
    </>
  )
}

export default AllAlertsPage
