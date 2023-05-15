import { ChakraProvider } from "@chakra-ui/react"
import { Dict } from '@chakra-ui/utils';
import { Session } from "next-auth";
import { SessionProvider } from "next-auth/react"
import { SessionCheckerProvider } from "./SessionCheckerProvider";

interface AllProvidersProps {
  children: React.ReactNode
  theme?: Dict
  session?: Session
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
      <SessionCheckerProvider>
        <ChakraProvider theme={theme}>
          {children}
        </ChakraProvider>
      </SessionCheckerProvider>
    </SessionProvider>
  )
}

export default AllProviders