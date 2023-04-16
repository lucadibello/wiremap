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
  Stack,
  ListItem,
  ListIcon,
  List,
} from '@chakra-ui/react'
import { CheckCircleIcon } from '@chakra-ui/icons'
import Navbar from '@/components/navbar'
import Footer from '@/components/Footer'

const HelpDocumentationPage = () => {
  return (
    <Box height="100vh" width="100%" display="flex" flexDirection="column">
      <Navbar />
      <Box flex="1" p={4} bgGradient="linear(to-t, teal.200, teal.300)">
        <Container maxW="container.xl">
          <VStack align="start" spacing={6}>
            <Heading as="h1" size="xl" color="white">
              Help and Documentation
            </Heading>

            <Text color="white">
              Welcome to our Help and Documentation page! Here you can find user
              guides, tutorials, and troubleshooting tips for using our tool. If
              you need further assistance, feel free to contact our support
              team.
            </Text>
          </VStack>
        </Container>
      </Box>
      <Box flex="1" p={4}>
        <Container maxW="container.xl">
          <VStack align="start" spacing={6}>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={10} mb={8}>
              <Box bg="white" borderRadius="md" p={6} boxShadow="md">
                <Heading as="h2" size="md" mb={4}>
                  User Guides
                </Heading>
                <Accordion allowToggle>
                  {/* Add more AccordionItem components for each guide */}
                  <AccordionItem>
                    <AccordionButton>
                      <Box flex="1" textAlign="left">
                        Getting Started
                      </Box>
                      <AccordionIcon />
                    </AccordionButton>
                    <AccordionPanel pb={4}>
                      Learn the basics of our tool and how to get started with
                      step-by-step instructions.
                    </AccordionPanel>
                  </AccordionItem>
                </Accordion>
              </Box>

              <Box bg="white" borderRadius="md" p={6} boxShadow="md">
                <Heading as="h2" size="md" mb={4}>
                  Tutorials
                </Heading>
                <Accordion allowToggle>
                  {/* Add more AccordionItem components for each tutorial */}
                  <AccordionItem>
                    <AccordionButton>
                      <Box flex="1" textAlign="left">
                        Advanced Features
                      </Box>
                      <AccordionIcon />
                    </AccordionButton>
                    <AccordionPanel pb={4}>
                      Explore our tool's advanced features and learn how to use
                      them effectively.
                    </AccordionPanel>
                  </AccordionItem>
                </Accordion>
              </Box>

              <Box bg="white" borderRadius="md" p={6} boxShadow="md">
                <Heading as="h2" size="md" mb={4}>
                  Troubleshooting
                </Heading>
                <Text>
                  For troubleshooting tips and solutions to common issues,
                  please visit our{' '}
                  <Link color="blue.500" href="/faq">
                    FAQ page
                  </Link>
                </Text>
              </Box>
            </SimpleGrid>

            <Box>
              <Heading as="h2" size="lg" mb={4}>
                Contact Support
              </Heading>
              <Text>
                If you need further assistance, feel free to contact our support
                team via{' '}
                <Link color="blue.500" href="mailto:support@example.com">
                  email
                </Link>
                , chat, or phone at +1 (123) 456-7890.
              </Text>
            </Box>

            <Box>
              <Heading as="h2" size="lg" mb={4}>
                Frequently Asked Questions (FAQ)
              </Heading>
              <Accordion allowToggle>
                {/* Add more AccordionItem components for each FAQ */}
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      Question 1
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>Answer 1</AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      Question 2
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>Answer 2</AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      Question 3
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>Answer 3</AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      Question 4
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>Answer 4</AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      Question 5
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>Answer 5</AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      Question 6
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>Answer 6</AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      Question 7
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>Answer 7</AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      Question 8
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>Answer 8</AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      Question 9
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>Answer 9</AccordionPanel>
                </AccordionItem>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      Question 10
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>Answer 10</AccordionPanel>
                </AccordionItem>
              </Accordion>
            </Box>
          </VStack>
        </Container>
      </Box>
      <Footer />
    </Box>
  )
}

export default HelpDocumentationPage
