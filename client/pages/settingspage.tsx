import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Stack,
  Heading,
  Container,
  useColorModeValue,
  Text,
  VStack,
  Divider,
  SimpleGrid,
  Switch,
  HStack,
  useColorMode,
} from '@chakra-ui/react'
import Navbar from '@/components/navbar'
import Footer from '@/components/Footer'
import { useState } from 'react'

const links = [
  { label: 'Home', href: '/' },
  { label: 'All alerts', href: '/allalerts' },
  { label: 'Settings', href: '/settingspage' },
]

// Theme switcher component
const ThemeSwitcher = () => {
  const { colorMode, toggleColorMode } = useColorMode()

  return (
    <HStack spacing={4}>
      <Text>{colorMode === 'light' ? 'Light' : 'Dark'} mode</Text>
      <Switch
        size="md"
        isChecked={colorMode === 'dark'}
        onChange={toggleColorMode}
      />
    </HStack>
  )
}

// Notifications toggle component
const NotificationsToggle = () => {
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true)

  const handleToggle = () => {
    setIsNotificationsEnabled(!isNotificationsEnabled)
  }

  return (
    <HStack spacing={4}>
      <Text>{isNotificationsEnabled ? 'Enabled' : 'Disabled'}</Text>
      <Switch
        size="md"
        isChecked={isNotificationsEnabled}
        onChange={handleToggle}
      />
    </HStack>
  )
}

const SettingsPage = () => {
  return (
    <Box minHeight="100vh" flexDirection="column" display="flex">
      <Navbar links={links} />
      <Container
        as={VStack}
        maxW="container.xl"
        py={12}
        spacing={4}
        align="stretch"
        flex="1"
      >
        <Heading
          as="h1"
          size="2xl"
          fontWeight="bold"
          color={useColorModeValue('gray.900', 'gray.50')}
          textAlign="center"
        >
          Settings
        </Heading>
        <Text textAlign="center" fontSize="lg" color="gray.500">
          Manage your preferences and settings here
        </Text>
        <Divider my={8} />
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10} w="full">
          <Stack spacing={4}>
            <FormControl id="email">
              <FormLabel>Email address</FormLabel>
              <Input type="email" />
            </FormControl>
            <FormControl id="password">
              <FormLabel>Password</FormLabel>
              <Input type="password" />
            </FormControl>
            <Button mt={4} colorScheme="teal" type="submit">
              Update
            </Button>
          </Stack>
          <Stack spacing={4}>
            <FormControl id="theme">
              <FormLabel>Theme</FormLabel>
              <ThemeSwitcher />
            </FormControl>
            <FormControl id="notifications">
              <FormLabel>Notifications</FormLabel>
              <NotificationsToggle />
            </FormControl>
            <Button mt={4} colorScheme="teal" type="submit">
              Update
            </Button>
          </Stack>
        </SimpleGrid>
      </Container>
      <Footer />
    </Box>
  )
}

export default SettingsPage
