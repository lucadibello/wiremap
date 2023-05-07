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
  Link,
  SimpleGrid,
  Container,
  useColorModeValue,
} from '@chakra-ui/react'
import Layout from '@/components/layouts/Layout'
import { NextPageWithLayout } from './_app'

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
          <VStack align="start" alignItems="center" spacing={6}>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={10} mb={8}>
              <Box bg={bgColor} borderRadius="md" p={6} boxShadow="md">
                <Heading as="h2" size="md" mb={4} color={textColor}>
                  User Guides
                </Heading>
                <Accordion allowToggle>
                  <AccordionItem>
                    <AccordionButton>
                      <Box flex="1" textAlign="left" color={textColor}>
                        Getting Started
                      </Box>
                      <AccordionIcon />
                    </AccordionButton>
                    <AccordionPanel pb={4} color={textColor}>
                      Learn the basics of our tool and how to get started with
                      step-by-step instructions.
                      <br />
                      <br />
                      <Link
                        color="blue.500"
                        href="https://www.keycloak.org/docs/latest/getting_started/index.html"
                        isExternal
                      >
                        Keycloak - How to create an account
                      </Link>
                      <br />
                      <Link
                        color="blue.500"
                        href="https://en.wikipedia.org/wiki/Pcap"
                        isExternal
                      >
                        What is a PCAP file?
                      </Link>
                    </AccordionPanel>
                  </AccordionItem>
                </Accordion>
              </Box>

              <Box bg={bgColor} borderRadius="md" p={6} boxShadow="md">
                <Heading as="h2" size="md" mb={4} color={textColor}>
                  Contact Support
                </Heading>
                <Text color={textColor}>
                  If you need further assistance, feel free to contact our
                  support team via
                  <Link color="blue.500" href="mailto:support@example.com">
                    email
                  </Link>
                  , chat, or phone at +1 (123) 456-7890.
                </Text>
              </Box>
            </SimpleGrid>{' '}
            <Box>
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
                      How do I create an account using Keycloak?
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    To create an account using Keycloak, visit the Keycloak
                    login page and click on "Register." Fill out the required
                    fields with your personal information and submit the form.
                    You will receive a confirmation email with a link to
                    activate your account.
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
                    Yes, you can export the analysis results in various formats,
                    such as CSV, JSON, or PDF. Look for the export option within
                    the tool, and select the desired format for your data.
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
                    We take data security seriously and implement
                    industry-standard security measures to protect your uploaded
                    files. However, it is always a good practice to remove any
                    sensitive information from the PCAP files before uploading
                    them for analysis.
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
