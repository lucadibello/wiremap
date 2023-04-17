// components/Footer.tsx
import React from 'react'
import { Box, Container, Text } from '@chakra-ui/react'

const Footer = () => {
  return (
    <Box bg="gray.100" py={4} mt={8}>
      <Container maxW="container.lg">
        <Text fontSize="sm" textAlign="center">
          &copy; {new Date().getFullYear()} Wiremap. All rights reserved.
        </Text>
      </Container>
    </Box>
  )
}

export default Footer
