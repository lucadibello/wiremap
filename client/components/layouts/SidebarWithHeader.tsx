// Source: https://chakra-templates.dev/navigation/sidebar
import React, { ReactNode } from 'react'
import { Link } from '@chakra-ui/next-js'
import {
  IconButton,
  Avatar,
  Box,
  CloseButton,
  Flex,
  HStack,
  VStack,
  Icon,
  useColorModeValue,
  Drawer,
  DrawerContent,
  Text,
  useDisclosure,
  BoxProps,
  FlexProps,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Divider,
  Button,
} from '@chakra-ui/react'
import {
  FiHome,
  FiMenu,
  FiChevronDown,
  FiRadio,
  FiMessageCircle,
  FiHelpCircle,
} from 'react-icons/fi'
import { IconType } from 'react-icons'
import { useSession } from 'next-auth/react'
import { Session } from 'next-auth'
import { signOut, signIn } from 'next-auth/react'
import { ColorModeSwitcher } from '../ColorModeSwitcher'

import Image from 'next/image';
import base64Encode from '@/util/encode'

interface LinkItemProps {
  name: string
  href: string
  icon: IconType
}

const linkItems: Array<LinkItemProps> = [
  { name: 'Homepage', href: '/homepage', icon: FiHome },
  { name: 'Scans', href: '/scans', icon: FiRadio },
  { name: 'Reporting', href: '/reporting', icon: FiMessageCircle },
  { name: 'Help', href: '/help', icon: FiHelpCircle },
]

const profileItems: Array<Omit<LinkItemProps, 'icon'>> = [
]

if (!process.env.NEXT_PUBLIC_API_ACCOUNT_PAGE) {
  console.warn(
    'NEXT_PUBLIC_API_ACCOUNT_PAGE is not set. Account page will not be shown.'
  )
} else {
  profileItems.push({
    name: 'Account',
    href: process.env.NEXT_PUBLIC_API_ACCOUNT_PAGE,
  })
}

export default function SidebarWithHeader({
  children,
}: {
  children: ReactNode
}) {
  const { isOpen, onOpen, onClose } = useDisclosure()
  // Load NextAuth session
  const { data: session, status } = useSession()

  return (
    <Box minH="100vh" bg={useColorModeValue('gray.100', 'gray.900')}>
      <SidebarContent
        onClose={() => onClose}
        display={{ base: 'none', md: 'block' }}
      />
      <Drawer
        autoFocus={false}
        isOpen={isOpen}
        placement="left"
        onClose={onClose}
        returnFocusOnClose={false}
        onOverlayClick={onClose}
        size="full"
      >
        <DrawerContent>
          <SidebarContent onClose={onClose} />
        </DrawerContent>
      </Drawer>
      {/* mobilenav */}
      <MobileNav onOpen={onOpen} session={session} status={status} />
      <Box ml={{ base: 0, md: 60 }} p="4" minH="89vh">
        {children}
      </Box>

      {/* Footer aligned to bottom */}
      <Box
        position={'relative'}
        bottom={0}
        left={0}
        right={0}
        bg={useColorModeValue('gray.100', 'gray.900')}
        zIndex={1}
        paddingLeft={{ base: 0, md: 60 }}
      ></Box>
    </Box>
  )
}

interface SidebarProps extends BoxProps {
  onClose: () => void
}

const SidebarContent = ({ onClose, ...rest }: SidebarProps) => {
  return (
    <Box
      zIndex={2}
      transition="3s ease"
      bg={useColorModeValue('white', 'gray.900')}
      borderRight="1px"
      borderRightColor={useColorModeValue('gray.200', 'gray.700')}
      w={{ base: 'full', md: 60 }}
      pos="fixed"
      h="full"
      {...rest}
    >
      <Flex h="20" alignItems="center" mx="8" mb={5} justifyContent="space-between">
        <Box pt={{ base: 4, md: 0 }}>
          <Image
            src={useColorModeValue('/logo-black.png', '/logo-white.png')}
            height={50}
            width={150}
            alt="Wiremap logo"
            priority={false}
            style={{ height: "auto", width: "auto" }}
          />
        </Box>
        <CloseButton display={{ base: 'flex', md: 'none' }} onClick={onClose} />
      </Flex>
      {linkItems.map(link => (
        <NavItem
          key={link.name}
          icon={link.icon}
          href={link.href}
          onClick={onClose}
        >
          {link.name}
        </NavItem>
      ))}
    </Box>
  )
}

interface NavItemProps extends FlexProps {
  icon: IconType
  children: ReactNode
  href: string
}
const NavItem = ({ icon, children, href, ...rest }: NavItemProps) => {
  return (
    <Link
      href={href}
      style={{ textDecoration: 'none' }}
      _focus={{ boxShadow: 'none' }}
    >
      <Flex
        align="center"
        p="4"
        mx="4"
        borderRadius="lg"
        role="group"
        cursor="pointer"
        _hover={{
          bg: 'cyan.400',
          color: 'white',
        }}
        {...rest}
      >
        {icon && (
          <Icon
            mr="4"
            fontSize="16"
            _groupHover={{
              color: 'white',
            }}
            as={icon}
          />
        )}
        {children}
      </Flex>
    </Link>
  )
}

interface MobileProps extends FlexProps {
  onOpen: () => void
  session: Session | null
  status: 'loading' | 'authenticated' | 'unauthenticated'
}

const MobileNav = ({ onOpen, session, status, ...rest }: MobileProps) => {
  const bgColor = useColorModeValue('white', 'gray.900')
  const borderColor = useColorModeValue('gray.200', 'gray.700')
  const subtitleColor = useColorModeValue('gray.600', 'gray.200')

  return (
    <Flex
      ml={{ base: 0, md: 60 }}
      px={{ base: 4, md: 4 }}
      height="20"
      alignItems="center"
      bg={useColorModeValue('white', 'gray.900')}
      borderBottomWidth="1px"
      borderBottomColor={useColorModeValue('gray.200', 'gray.700')}
      justifyContent={{ base: 'space-between', md: 'flex-end' }}
      {...rest}
    >
      <IconButton
        display={{ base: 'flex', md: 'none' }}
        onClick={onOpen}
        variant="outline"
        aria-label="open menu"
        icon={<FiMenu />}
      />
      <Box
        display={{ base: 'flex', md: 'none' }}
      >
        <Image
          src={useColorModeValue('/logo-black.png', '/logo-white.png')}
          height={50}
          width={100}
          priority={false}
          alt="Wiremap logo"
          style={{ height: "auto", width: "auto" }}
        />
      </Box>

      <HStack spacing={{ base: '0', md: '6' }}>
        {/* Color mode switcher */}
        <ColorModeSwitcher />

        <Flex alignItems={'center'}>
          {status == 'authenticated' && session ? (
            <Menu>
              <MenuButton
                py={2}
                transition="all 0.3s"
                _focus={{ boxShadow: 'none' }}
              >
                <HStack>
                  <Avatar
                    size={'sm'}
                    src={
                      session.user?.image ||
                      'https://api.dicebear.com/6.x/bottts-neutral/svg?seed=' +
                      base64Encode(session.user?.email || '')
                    }
                  />
                  <VStack
                    display={{ base: 'none', md: 'flex' }}
                    alignItems="flex-start"
                    spacing="1px"
                    ml="2"
                  >
                    <Text fontSize="sm">{session?.user?.name}</Text>
                    <Text fontSize="xs" color={subtitleColor}>
                      User
                    </Text>
                  </VStack>
                  <Box display={{ base: 'none', md: 'flex' }}>
                    <FiChevronDown />
                  </Box>
                </HStack>
              </MenuButton>
              <MenuList bg={bgColor} borderColor={borderColor}>
                {profileItems.map(link => (
                  <Link
                    key={link.name}
                    href={link.href}
                    _hover={{ textDecoration: 'none' }}
                  >
                    <MenuItem>{link.name}</MenuItem>
                  </Link>
                ))}
                <Divider />
                <MenuItem
                  onClick={() =>
                    signOut({
                      redirect: true,
                      callbackUrl: '/',
                    })
                  }
                >
                  Logout
                </MenuItem>
              </MenuList>
            </Menu>
          ) : (
            <Button
              size="sm"
              rounded="md"
              colorScheme="teal"
              variant="outline"
              onClick={() => signIn('keycloak', { callbackUrl: '/homepage' })}
            >
              Login
            </Button>
          )}
        </Flex>
      </HStack>
    </Flex>
  )
}
