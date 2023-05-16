// pages/HomePage.tsx
import React from 'react'
import Layout from '@/components/layouts/Layout'
import {
  Box,
  Button,
  Divider,
  HStack,
  Heading,
  Text,
  useBreakpointValue,
  useColorModeValue,
} from '@chakra-ui/react'
import { NextPageWithLayout } from './_app'
import Link from 'next/link'
import { useSession } from 'next-auth/react'

const HomePage: NextPageWithLayout = () => {
  const fontSize = useBreakpointValue({ base: 'lg', md: '2xl', lg: '4xl' })
  const buttonTheme = useColorModeValue('blue', 'teal')

  const { data: session } = useSession()

  return (
    <Box>
      {/* Welcome message */}
      <Heading fontSize={fontSize} mb={4}>
        Welcome, {session?.user?.name} 👋
      </Heading>
      <Divider mb={4} />

      {/* Description */}
      <Text fontSize="xl" mb={8}>
        Welcome to Wiremap. This application allows you to
        upload a PCAP file and analyze the network traffic.
      </Text>

      {/* Button to upload a new scan */}
      <HStack mb={8}>
        <Link href={'/scans/new'}>
          <Button
            size="lg"
            colorScheme={buttonTheme}
          >
            New Scan
          </Button>
        </Link>
        <Link href={'/scans'}>
          <Button
            size="lg"
            colorScheme={buttonTheme}
            variant={'outline'}
          >
            View Scans
          </Button>
        </Link>
      </HStack>
    </Box>
  )
}

HomePage.getLayout = page => <Layout>{page}</Layout>

export default HomePage
