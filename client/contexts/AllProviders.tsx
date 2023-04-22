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
    <SessionProvider session={session}>
      <ChakraProvider theme={theme}>
        {children}
      </ChakraProvider>
    </SessionProvider>
  )
}

export default AllProviders