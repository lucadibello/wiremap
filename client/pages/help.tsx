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
              guides, tutorials, and troubleshooting tips for using our tool. If
              you need further assistance, feel free to contact our support
              team.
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
                    </AccordionPanel>
                  </AccordionItem>
                </Accordion>
              </Box>

              <Box bg={bgColor} borderRadius="md" p={6} boxShadow="md">
                <Heading as="h2" size="md" mb={4} color={textColor}>
                  Tutorials
                </Heading>
                <Accordion allowToggle>
                  <AccordionItem>
                    <AccordionButton>
                      <Box flex="1" textAlign="left" color={textColor}>
                        Advanced Features
                      </Box>
                      <AccordionIcon />
                    </AccordionButton>
                    <AccordionPanel pb={4} color={textColor}>
                      Explore our tool&apos;s advanced features and learn how to use
                      them effectively.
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
            </SimpleGrid>

            <Box>
              <Heading as="h2" size="lg" mb={4}>
                Frequently Asked Questions (FAQ)
              </Heading>
              <Accordion allowToggle>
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
    </Box>
  )
}

HelpPage.getLayout = page => <Layout>{page}</Layout>

export default HelpPage
