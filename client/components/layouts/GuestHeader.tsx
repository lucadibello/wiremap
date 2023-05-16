// Source: https://chakra-templates.dev/navigation/sidebar
import React, { ReactNode } from 'react'
import {
  Box,
  Flex,
  HStack,
  useColorModeValue,
  FlexProps,
  Button,
} from '@chakra-ui/react'

import { signIn } from 'next-auth/react'
import { ColorModeSwitcher } from '../ColorModeSwitcher'


export default function GuestHeader({
  children,
}: {
  children: ReactNode
}) {
  return (
    <Box minH="100vh" bg={useColorModeValue('gray.100', 'gray.900')}>
      {/* mobilenav */}
      <MobileNav />
      <Box p="4" minH="89vh">
        {children}
      </Box>
    </Box>
  )
}

interface MobileProps extends FlexProps {
}

const MobileNav = ({ ...rest }: MobileProps) => {
  return (
    <Flex
      px={{ base: 4, md: 4 }}
      height="20"
      alignItems="center"
      bg={useColorModeValue('white', 'gray.900')}
      borderBottomWidth="1px"
      borderBottomColor={useColorModeValue('gray.200', 'gray.700')}
      justifyContent={{ base: 'space-between', md: 'flex-end' }}
      {...rest}
    >
      {/* Spacer */}
      <Box
        display={{ base: 'flex', md: 'none' }}
      />

      {/* Actual navbar */}
      <HStack spacing={{ base: '0', md: '6' }}>
        {/* Color mode switcher */}
        <ColorModeSwitcher />

        <Flex alignItems={'center'}>
          <Button
            size="sm"
            rounded="md"
            colorScheme="blue"
            variant="outline"
            onClick={() => signIn('keycloak', { callbackUrl: '/homepage' })}
          >
            Login
          </Button>
        </Flex>
      </HStack>
    </Flex>
  )
}
