import Layout from "@/components/layouts/Layout";
import { NextPageWithLayout } from "./_app";
import { Flex, Text } from "@chakra-ui/react";

const IndexPage: NextPageWithLayout = () => {
  return (
    <Flex height="100vh" width="100%" display="flex" flexDirection="column">
      <Text
        fontSize={["2xl", "4xl"]}
      >
        Wiremap
      </Text>
      <Text>A sophisticated network mapper and analyser</Text>
    </Flex>
  );
}

IndexPage.getLayout = page => <Layout>{page}</Layout>

export default IndexPage