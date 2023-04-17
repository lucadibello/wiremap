import React from 'react'
import {
  Box,
  VStack,
  HStack,
  Avatar,
  Text,
  Grid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  useColorModeValue,
} from '@chakra-ui/react'
import { NextPageWithLayout } from './_app'
import Layout from '@/components/layouts/Layout'

const userData = {
  name: 'John Doe',
  username: 'johndoe',
  email: 'john.doe@example.com',
  location: 'New York, USA',
  registrationDate: '2021-07-15',
  lastLogin: '2022-09-24',
  bio: 'A passionate software engineer with experience in developing scalable applications.',
  totalProjects: 42,
  successRate: 95,
}

const ProfilePage: NextPageWithLayout = () => {
  const cardBg = useColorModeValue('white', 'gray.700')
  const textColor = useColorModeValue('gray.700', 'white')

  return (
    <Box minHeight="100vh" flexDirection="column" display="flex">
      <Box
        display="flex"
        flexDirection="column"
        height="100%"
        justifyContent="center"
        alignItems="center"
        py={8}
        px={{ base: 4, md: 8 }}
      >
        <Box
          maxW={{ base: '90%', md: '60%' }}
          w="full"
          bg={cardBg}
          boxShadow="2xl"
          borderRadius="md"
          p={6}
        >
          <VStack spacing={6} align="start">
            <HStack spacing={6}>
              <Avatar
                size="xl"
                src="https://cdn.iconscout.com/icon/free/png-256/avatar-370-456322.png"
              />
              <VStack spacing={1} align="start">
                <Text fontSize="2xl" fontWeight="bold" color={textColor}>
                  {userData.name}
                </Text>
                <Text fontSize="md" color={textColor}>
                  @{userData.username}
                </Text>
              </VStack>
            </HStack>
            <Text fontSize="md" color={textColor}>
              {userData.email}
            </Text>
            <Text fontSize="md" color={textColor}>
              {userData.location}
            </Text>
            <Text fontSize="md" color={textColor}>
              Registered on {userData.registrationDate}
            </Text>
            <Text fontSize="md" color={textColor}>
              Last login: {userData.lastLogin}
            </Text>
            <Text fontSize="md" color={textColor}>
              {userData.bio}
            </Text>
            <Grid
              templateColumns="repeat(2, 1fr)"
              gap={6}
              mt={4}
              w="full"
              alignItems="center"
              justifyContent="center"
            >
              <Stat>
                <StatLabel>Total Projects</StatLabel>
                <StatNumber>{userData.totalProjects}</StatNumber>
              </Stat>
              <Stat>
                <StatLabel>Success Rate</StatLabel>
                <StatNumber>{userData.successRate}%</StatNumber>
                <StatHelpText>
                  <StatArrow type="increase" />
                  10% since last month
                </StatHelpText>
              </Stat>
            </Grid>
          </VStack>
        </Box>
      </Box>
    </Box>
  )
}

ProfilePage.getLayout = page => <Layout>{page}</Layout>

export default ProfilePage
