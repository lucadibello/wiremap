import {
  Box,
  Flex,
  Heading,
  IconButton,
  Text,
  useColorModeValue,
} from '@chakra-ui/react'
import { ArrowBackIcon } from '@chakra-ui/icons'
import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

const CallUsPage = () => {
  const color = useColorModeValue(
    ['blue.500', 'blue.500', 'blue.500'],
    ['gray.900', 'gray.900', 'blue.900']
  )
  const router = useRouter()

  return (
    <Box
      as="main"
      maxW="6xl"
      mx="auto"
      px={{ base: '6', md: '8' }}
      minH="100vh"
    >
      <Flex as="nav" align="center" justify="space-between" mb="4">
        {' '}
        <Link href="/" passHref>
          <IconButton
            as="a"
            aria-label="Go back home"
            icon={<ArrowBackIcon />}
          />
        </Link>
        <Heading color={color} as="h2" size="lg">
          Contact Us
        </Heading>
      </Flex>
      <Box
        bg="white"
        p={'10px'}
        shadow="lg"
        borderWidth="2px"
        rounded="lg"
        mt={4}
      >
        <Text mb={4} fontSize="2xl" fontWeight="bold" color={color}>
          Have any questions?
        </Text>
        <Text mb={4} fontSize="lg" color="gray.600">
          We are here to help. Reach out to us and we will respond as soon as
          possible.
        </Text>
        <Text fontSize="lg" color="gray.600">
          Phone: (800) 555-1234
        </Text>
        <Text fontSize="lg" color="gray.600">
          Email: support@example.com
        </Text>
      </Box>
    </Box>
  )
}

export default CallUsPage
