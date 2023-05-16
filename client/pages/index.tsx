import GuestLayout from "@/components/layouts/GuestLayout";
import { NextPageWithLayout } from "./_app";
import { Box, Button, Flex, Text, useColorModeValue } from "@chakra-ui/react";
import Image from "next/image";
import { signIn } from "next-auth/react";

const IndexPage: NextPageWithLayout = () => {

  const logoUri = useColorModeValue('/logo-black.png', '/logo-white.png')

  return (
    <Flex height="70vh" width="100%" display="flex" flexDirection="column" justifyContent="center" alignItems="center">
      {/* Webapp logo + slogan */}
      <Box>
        <Image
          src={logoUri}
          height={200}
          width={500}
          priority={false}
          style={{ height: "auto", width: "auto" }}
          alt="Wiremap logo"
        />
        <Text textAlign={"center"}>A sophisticated network mapper and analyser</Text>
      </Box>

      {/* Login button */}
      <Box mt={10}>
        <Button colorScheme="blue" size="lg" variant={"outline"} onClick={() => signIn('keycloak', { callbackUrl: '/homepage' })}>
          Login to get started
        </Button>
      </Box>
    </Flex >
  );
}

IndexPage.getLayout = page => <GuestLayout>{page}</GuestLayout>

export default IndexPage