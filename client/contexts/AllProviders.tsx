import { ChakraProvider } from "@chakra-ui/react"
import { Dict } from '@chakra-ui/utils';
import { SessionProvider } from "next-auth/react"

interface AllProvidersProps {
  children: React.ReactNode
  theme?: Dict
  session?: any
}

const AllProviders = ({ children, theme, session }: AllProvidersProps) => {
  return (
    <SessionProvider
      session={session}
      // Re-fetch session every 4 minutes
      refetchInterval={4 * 60}
      // Re-fetches session when window is focused
      refetchOnWindowFocus={true}
    >
      <ChakraProvider theme={theme}>
        {children}
      </ChakraProvider>
    </SessionProvider>
  )
}

export default AllProviders