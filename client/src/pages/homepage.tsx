import * as React from "react"
import {
  Box,
  Text,
  Link,
  VStack,
  Grid,
} from "@chakra-ui/react"
import { Logo } from "../Logo"
import { ColorModeSwitcher } from "../ColorModeSwitcher"

const Homepage = () => (
  <Box textAlign="center" fontSize="xl">
    <Grid minH="100vh" p={3}>
      <ColorModeSwitcher justifySelf="flex-end" />
      <VStack spacing={8}>
        <Logo h="40vmin" pointerEvents="none" />
        <Text>
          Homepage route
        </Text>
        <Link
          color="teal.500"
          href="/inspect"
          fontSize="2xl"
          rel="noopener noreferrer"
        >
          Go to second page
        </Link>
      </VStack>
    </Grid>
  </Box>
)

export default Homepage