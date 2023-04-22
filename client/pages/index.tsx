// pages/HomePage.tsx
import React from 'react'
import Layout from '@/components/layouts/Layout'
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Image,
  Text,
  useBreakpointValue,
} from '@chakra-ui/react'
import { useRouter } from 'next/router'
import { NextPageWithLayout } from './_app'

const HomePage: NextPageWithLayout = () => {
  const router = useRouter()
  const fontSize = useBreakpointValue({ base: 'lg', md: '2xl', lg: '4xl' })

  return (
    <Flex
      minH="100vh"
      direction="column"
      align="center"
      justify="center"
      bgGradient="linear(to-r, teal.500, teal.300)"
    >
      <Container maxW="container.lg">
        <Box textAlign="center" color="white">
          <Heading fontSize={fontSize} mb={4}>
            Hey!! Upload your PCAP file and begin a scan!
          </Heading>
          <Text fontSize="xl" mb={8}>
            Discover insights from your network traffic with just a few clicks.
          </Text>
          <Button
            size="lg"
            colorScheme="whiteAlpha"
            onClick={() => {
              router.push('/scans/new')
            }}
          >
            New Scan
          </Button>
        </Box>
        <Image
          src="https://images.unsplash.com/photo-1639322537228-f710d846310a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1632&q=80"
          alt="Network visualization"
          mt={8}
          maxW="100%"
          borderRadius="md"
          boxShadow="2xl"
        />
      </Container>
    </Flex>
  )
}

HomePage.getLayout = page => <Layout>{page}</Layout>

export default HomePage
