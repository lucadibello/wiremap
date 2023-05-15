// src/components/HelpDocumentationPage.tsx
import React from 'react'
import {
  Box,
  VStack,
  Heading,
  Text,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  useColorModeValue,
  Container,
  Code,
  ListItem,
  UnorderedList,
} from '@chakra-ui/react'
import Layout from '@/components/layouts/Layout'
import { NextPageWithLayout } from './_app'
import { Link } from '@chakra-ui/next-js'

const HelpPage: NextPageWithLayout = () => {
  const bgColor = useColorModeValue('white', 'gray.700')
  const textColor = useColorModeValue('black', 'white')
  return (
    <Box height="100vh" width="100%" display="flex" flexDirection="column">
      <Box
        flex="1"
        p={4}
        bgGradient={useColorModeValue(
          'linear(to-t, teal.200, teal.300)',
          'linear(to-t, teal.600, teal.700)'
        )}
      >
        <Container maxW="container.xl">
          <VStack align="start" spacing={6}>
            <Heading as="h1" size="xl" color={textColor}>
              Help and Documentation
            </Heading>

            <Text color={textColor}>
              Welcome to our Help and Documentation page! Here you can find user
              guides, FAQs, and troubleshooting tips for using our tool. If you
              need further assistance, feel free to contact our support team.
            </Text>
          </VStack>
        </Container>
      </Box>
      <Box flex="1" p={4}>
        <Container maxW="container.xl">
          <VStack w={{ base: '100%', md: '80%' }} align="start" alignItems="center" spacing={6}>

            {/* First box */}
            <Box
              bg={bgColor}
              borderRadius="md"
              p={6}
              boxShadow="md"
              w="full"
            >
              <Heading as="h2" size="md" mb={4} color={textColor}>
                User Guides
              </Heading>
              <Accordion allowToggle>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left" color={textColor}>
                      Getting Started with Wiremap
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4} color={textColor}>

                    To begin using our powerful tool, we highly recommend familiarizing yourself with the comprehensive official documentation of the product. This valuable resource will provide you with all the necessary guidance on how to effectively utilize the tool&apos;s features and capabilities.
                    <br /><br />
                    Once you have successfully created an account and logged in, you&apos;re ready to take the next step. Start by uploading your PCAP file, which contains the data you wish to analyze. Simply navigate to <Link href='/scans/new' color="teal.500" >this page</Link> and follow the intuitive instructions provided. Depending on the size of the file, the analysis process may take a few minutes to complete, so please be patient during this time.
                    <br /><br />
                    Once the analysis is finished, you&apos;ll find the results conveniently listed on the dedicated <Link href={'/scans'} color="teal.500">Scans</Link> page. Here, you&apos;ll have a clear overview of all your completed analyses and can easily access their respective details.
                    <br /><br />
                    To delve deeper into the findings of a specific scan, simply click on it to view the comprehensive results. This will provide you with a wealth of insightful information, enabling you to gain a deeper understanding of your data and make informed decisions based on the analysis conducted.
                    <br /><br />
                    By following these straightforward steps, you&apos;ll be well on your way to leveraging the full potential of our tool and unlocking valuable insights from your PCAP files.
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left" color={textColor}>
                      Configuring <Code>decoder</Code> microservice
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4} color={textColor}>
                    The correct configuration of the <Code>decoder</Code> microservice is vital for the proper functioning of our tool. It is responsible for decoding the PCAP file and extracting the relevant data for further analysis, it is therefore crucial to ensure that it is configured correctly to avoid any issues.
                    <br /><br />
                    Please, for the correct configuration, follow the detailed instructions outlined in the <Link href={"https://github.com/lucadibello/Wiremap/blob/main/decoder/configs/README.md"} color={"teal.500"}>decoder microservice configuration guide</Link> available on GitHub.
                    <br /><br />
                    This comprehensive guide provides step-by-step instructions and valuable insights to help you configure the <Code>decoder</Code> microservice correctly. By following the guidelines outlined in the guide, you&apos;ll be able to optimize the performance and reliability of our tool, ensuring it meets your specific requirements.
                    <br /><br />
                    We strongly encourage you to consult the <Link href={"https://github.com/lucadibello/Wiremap/blob/main/decoder/configs/README.md"} color={"teal.500"}>decoder microservice configuration guide</Link> before proceeding with the configuration process. It serves as an invaluable resource, ensuring that you can leverage the full potential of our tool and achieve optimal results in your endeavors.
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left" color={textColor}>
                      Configuring <Code>recorder</Code> microservice
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4} color={textColor}>
                    The correct configuration of the <Code>recorder</Code> microservice is vital for the proper functioning of our tool. It is responsible for the recording of PCAP file scans and the storage of the results, it is therefore crucial to ensure that it is configured correctly to avoid any issues.
                    <br /><br />
                    To ensure the accurate configuration of the <Code>recorder</Code> microservice, we highly recommend following the detailed instructions provided in the <Link href={"https://github.com/lucadibello/Wiremap/blob/main/recorder/configs/README.md"} color={"teal.500"}>recorder microservice configuration guide</Link> available on GitHub.
                    <br /><br />
                    This comprehensive guide offers step-by-step instructions and invaluable insights to assist you in configuring the <Code>recorder</Code> microservice accurately. By diligently adhering to the guidelines outlined in the guide, you&apos;ll optimize the performance and reliability of our tool, guaranteeing it meets your specific requirements.
                    <br /><br />
                    We strongly urge you to consult the <Link href={"https://github.com/lucadibello/Wiremap/blob/main/recorder/configs/README.md"} color={"teal.500"}>recorder microservice configuration guide</Link> before initiating the configuration process. This guide serves as an invaluable resource, enabling you to fully leverage the potential of our tool and achieve optimal results in your endeavors.
                  </AccordionPanel>
                </AccordionItem>
              </Accordion>
            </Box>

            {/* Second box */}
            <Box
              bg={bgColor}
              w="full"
              borderRadius="md"
              p={6}
              boxShadow="md"
            >
              <Heading as="h2" size="md" mb={4} color={textColor}>
                Useful Links
              </Heading>
              <Box>
                <UnorderedList>
                  {/* GitHub repository */}
                  <ListItem>
                    <Link href="https://github.com/lucadibello/Wiremap" color="teal.500">GitHub repository</Link>
                  </ListItem>
                  {/* Sample PCAP files repository */}
                  <ListItem>
                    <Link href="https://wiki.wireshark.org/SampleCaptures" color="teal.500">Sample PCAP files repository</Link>
                  </ListItem>
                  {/* Mac Vendors - MAC address Lookup*/}
                  <ListItem>
                    <Link href="https://macvendors.com/" color="teal.500">MAC Address Lookup</Link>
                  </ListItem>
                  {/* TCP / UDP port numbers */}
                  <ListItem>
                    <Link href="https://en.wikipedia.org/wiki/List_of_TCP_and_UDP_port_numbers" color="teal.500">TCP / UDP port numbers</Link>
                  </ListItem>
                  {/* Service Name and Transport Protocol Port Number Registry */}
                  <ListItem>
                    <Link href="https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml" color="teal.500">Service Name and Transport Protocol Port Number Registry</Link>
                  </ListItem>
                  {/* IEEE 802 Numbers */}
                  <ListItem>
                    <Link href="https://www.iana.org/assignments/ieee-802-numbers/ieee-802-numbers.xhtml" color="teal.500">IEEE 802 Numbers</Link>
                  </ListItem>
                </UnorderedList>
              </Box>
            </Box>


            {/* Third box */}
            <Box w="full">
              <Heading as="h2" size="lg" mb={4}>
                Frequently Asked Questions (FAQ)
              </Heading>
              <Accordion allowToggle>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      What is a PCAP file?
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    A PCAP file is a Packet CAPture file format that stores
                    network traffic data. It is widely used in network analysis
                    and troubleshooting to capture the data packets transmitted
                    or received over a network.
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      Where can I find a PCAP file?
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    You can find PCAP files from various sources such as
                    Wireshark, network analysis tools, or by capturing network
                    traffic using a packet sniffer. There are also publicly
                    available PCAP repositories online that provide sample files
                    for educational purposes.
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      What is the limit on the size of a PCAP file?
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    There is no specific limit on the size of a PCAP file.
                    However, larger files may take longer to load and process
                    when generating visualizations or performing analysis. It is
                    recommended to keep the file size manageable for the best
                    user experience.
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      Is there a dark mode?
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    Yes, there is a dark mode available. You can enable or
                    disable dark mode in the settings of our tool. Simply
                    navigate to the settings menu and toggle the dark mode
                    option.
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      Can I export the analysis results?
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    Unfortunately, at the moment Wiremap does not support the export of analysis results.
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      How do I update my account information?
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    To update your account information, log in to your account
                    and navigate to the account settings or profile page. From
                    there, you can edit your personal information, change your
                    password, or update other preferences.
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      What types of network traffic can be analyzed?
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    Our tool can analyze various types of network traffic,
                    including TCP, UDP, ICMP, and other common protocols. It can
                    help you identify patterns, anomalies, and potential
                    security issues in the captured data.
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      How do I troubleshoot issues with the tool?
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    If you encounter issues while using the tool, first refer to
                    the user guides and FAQs on this page. If you still need
                    assistance, contact our support team via email, chat, or
                    phone for further help.
                    <br /><br />
                    If you encounter issues while using the tool, first refer to the user guides and FAQs on this page. If you still need assistance, contact our support via GitHub issues or email for further help (see repository README for contact information).
                  </AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      Are my uploaded PCAP files secure?
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    We take data security seriously and implement industry-standard security measures to protect your uploaded files. After the analysis is complete, the files are automatically removed from our servers to ensure your privacy.
                    <br /><br />
                    However, since the analysis results are stored on our servers, it is always a good practice to remove any sensitive information from the PCAP files before uploading them for analysis.
                  </AccordionPanel>
                </AccordionItem>
              </Accordion>
            </Box>
          </VStack>
        </Container>
      </Box>
    </Box>
  )
}

HelpPage.getLayout = page => <Layout>{page}</Layout>

export default HelpPage
