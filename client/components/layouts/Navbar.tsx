// components/Navbar.tsx
import { ArrowForwardIcon } from '@chakra-ui/icons'
import {
  Box,
  Button,
  Flex,
} from '@chakra-ui/react'
import Link from 'next/link'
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

export type NavbarLinkItem = {
  label: string
  href: string
}

type NavbarProps = {
  links: NavbarLinkItem[]
}

const Navbar = ({ links }: NavbarProps) => {
  const { isOpen, onOpen, onClose } = useDisclosure()

  const renderLinks = (isMobile: boolean) => (
    <>
      {links.map(link => (
        <Link key={link.label} href={link.href} passHref>
          <Button
            fontSize="lg"
            fontWeight="bold"
            color="white"
            backgroundColor="transparent"
            _hover={{ backgroundColor: 'gray.700' }}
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
    <Box bg="gray.900">
      <Box maxW="6xl" px={{ base: '6', md: '8' }} mx="auto">
        <Flex
          justifyContent="space-between"
          alignItems="center"
          height="4rem"
          wrap="wrap"
        >
          {renderLinks(false)}
          <IconButton
            ml="auto"
            display={{ base: 'flex', md: 'none' }}
            onClick={onOpen}
            aria-label="Open menu"
            icon={<HamburgerIcon />}
            color="white"
            backgroundColor="transparent"
            _hover={{ backgroundColor: 'gray.700' }}
          />
          <Drawer isOpen={isOpen} onClose={onClose} placement="right">
            <DrawerOverlay />
            <DrawerContent>
              <DrawerHeader
                borderBottomWidth="1px"
                backgroundColor={'black'}
                color={'white'}
              >
                Menu
              </DrawerHeader>
              <DrawerBody backgroundColor={'black'} color={'white'}>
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
            >
              Call us
            </Button>
          </Link>
        </Flex>
      </Box>
    </Box>
  )
}

export default Navbar
