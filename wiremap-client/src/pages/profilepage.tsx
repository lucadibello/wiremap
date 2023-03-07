import React, { useState, useEffect } from "react";
import {
  FormControl,
  FormLabel,
  Input,
  Button,
  VStack,
  useToast,
  Box,
  Heading,
  Image,
  InputGroup,
  InputLeftElement,
  Card,
  CardBody,
  CardHeader,
  Stack,
  StackDivider,
  useTheme,
  Flex,
  Link,
  List,
  ListIcon,
  ListItem,
} from "@chakra-ui/react";
import {
  PhoneIcon,
  AddIcon,
  WarningIcon,
  LockIcon,
  EmailIcon,
  LinkIcon,
} from "@chakra-ui/icons";
import axios from "axios";

import { SubmitHandler, useForm } from "react-hook-form";

const ProfilePage = () => {
    const theme = useTheme();
    const toast = useToast();
    const [userInfo, setUserInfo] = useState(null);
    const [userRole, setUserRole] = useState(null);
    const [userAge, setUserAge] = useState(null);
    const [userPosition, setUserPosition] = useState(null);
  
    useEffect(() => {
      axios.get("http://127.0.0.1:8000/api/profile").then((res) => {
        setUserInfo(res.data.user);
        setUserRole(res.data.role);
        setUserAge(res.data.age);
        setUserPosition(res.data.position);
      });
    }, []);
  
    return (
      <Card
        backgroundColor={theme.colors.gray[100]}
        borderRadius="lg"
        boxShadow="lg"
        maxWidth="md"
        mx="auto"
        my="4"
        p="4"
      >
        <CardHeader>
          {/* <Heading size="md">{userInfo ? userInfo.name : ""}</Heading> */}
          <Heading size="md">John Doe</Heading>
        </CardHeader>
  
        <CardBody>
          <Stack divider={<StackDivider />} spacing="4">
            <Box>
              <Heading size="xs" textTransform="uppercase">
                Role
              </Heading>
              <span>{userRole ? userRole : ""}ADMIN</span>
            </Box>
  
            <Box>
              <Heading size="xs" textTransform="uppercase">
                Age
              </Heading>
              <span>{userAge ? userAge : ""}34</span>
            </Box>
            <Box>
              <Heading size="xs" textTransform="uppercase">
                Position
              </Heading>
              <span>{userPosition ? userPosition : ""}CEO</span>
            </Box>
            <Box>
              <Heading size="xs" textTransform="uppercase">
                Contact
              </Heading>
              <Flex direction="row" align="center">
                <Link href="tel:+123-456-7890">
                  <List>
                    <ListItem>
                      <ListIcon
                        children={<PhoneIcon color="gray.300" />}
                        color="green.500"
                      />
                      <span>+123-456-7890</span>
                    </ListItem>
                    <ListItem>
                      <ListIcon
                        children={<EmailIcon color="gray.300" />}
                        color="red.500"
                      />
                      <span>example@email.com</span>
                    </ListItem>
                    <ListItem>
                      <ListIcon
                        children={<LinkIcon color="gray.300" />}
                        color="blue.500"
                      />
                      <span>example.com</span>
                    </ListItem>
                  </List>
                </Link>
              </Flex>
            </Box>
          </Stack>
        </CardBody>
      </Card>
    );
  };
  
  export default ProfilePage;