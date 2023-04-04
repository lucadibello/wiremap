import { ChakraProvider } from "@chakra-ui/react"
import { Dict } from '@chakra-ui/utils';

interface AllProvidersProps {
  children: React.ReactNode
  theme?: Dict
}

const AllProviders = ({ children, theme }: AllProvidersProps) => {
  return (
    <ChakraProvider theme={theme}>
      {children}
    </ChakraProvider>
  )
}

export default AllProviders