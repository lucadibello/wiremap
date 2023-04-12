// components/Navbar.tsx
import { ArrowForwardIcon } from '@chakra-ui/icons'
import { Box, Button, useColorModeValue } from '@chakra-ui/react'
import { useState } from 'react'
import Link from 'next/link'
import SearchBar from './searchbar'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  IconButton,
  useDisclosure,
} from '@chakra-ui/react'
import { HamburgerIcon } from '@chakra-ui/icons'

type LinkItem = {
  label: string
  href: string
}

type NavbarProps = {
  links: LinkItem[]
}

const Navbar = ({ links }: NavbarProps) => {
  const { isOpen, onOpen, onClose } = useDisclosure()

  const colors = useColorModeValue(
    ['gray.50', 'gray.50', 'blue.50'],
    ['gray.900', 'gray.900', 'blue.900']
  )

  const [tabIndex, setTabIndex] = useState(0)
  const bg = colors[tabIndex]

  const renderLinks = (isMobile: boolean) => (
    <>
      {links.map(link => (
        <Link key={link.label} href={link.href} passHref>
          <Button
            as="a"
            colorScheme="teal"
            variant="ghost"
            display={{ base: isMobile ? 'block' : 'none', md: 'inline-flex' }}
            width={isMobile ? '100%' : 'auto'}
          >
            {link.label}
          </Button>
        </Link>
      ))}
    </>
  )

  return (
    <Box bg={bg} mb="4">
      <Box maxW="6xl" mx="auto" px={{ base: '6', md: '8' }}>
        <div
          style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}
        >
          {renderLinks(false)}
          <IconButton
            ml="auto"
            display={{ base: 'flex', md: 'none' }}
            onClick={onOpen}
            aria-label="Open menu"
            icon={<HamburgerIcon />}
          />
          <Drawer isOpen={isOpen} onClose={onClose} placement="right">
            <DrawerOverlay />
            <DrawerContent>
              <DrawerHeader borderBottomWidth="1px">Menu</DrawerHeader>
              <DrawerBody>
                {renderLinks(true)}
                <Box as={Link} href="/calluspage" passHref>
                  <Button
                    as="a"
                    display="block"
                    width="100%"
                    mt={2}
                    alignContent={'center'}
                    alignItems={'center'}
                    rightIcon={<ArrowForwardIcon />}
                    colorScheme="teal"
                    variant="outline"
                  >
                    Call us
                  </Button>
                </Box>
              </DrawerBody>
            </DrawerContent>
          </Drawer>
          <Link href="/calluspage">
            <Button
              ml="auto"
              alignContent={'center'}
              alignItems={'center'}
              rightIcon={<ArrowForwardIcon />}
              colorScheme="teal"
              variant="outline"
              as="a"
            >
              Call us
            </Button>
          </Link>
          <SearchBar />
        </div>
      </Box>
    </Box>
  )
}

export default Navbar
