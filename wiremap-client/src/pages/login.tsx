import React, { useState } from "react";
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
} from "@chakra-ui/react";
import {
  PhoneIcon,
  AddIcon,
  WarningIcon,
  LockIcon,
  EmailIcon,
} from "@chakra-ui/icons";

import { SubmitHandler, useForm } from "react-hook-form";

type Inputs = {
  username: string;
  password: string;
};

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Inputs>();
  const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data);

  console.log(watch("username")); // watch input value by passing the name of it

  return (
    <Box
      boxSize="sm"
      width="100%"
      maxWidth="36rem"
      mt="2rem"
      mx="auto"
      bg="primary.100"
      rounded="lg"
      p="2rem"
    >
      <Heading as="h1" mb="2rem" textAlign="center" color="primary.500">
        Login
      </Heading>

      <Image
        marginEnd="0px"
        border="8px"
        borderRadius="full"
        boxSize="200px"
        src="https://www.drupal.org/files/project-images/Disable%20Login%20Page-Icon.png"
        alt="Login image"
        mx="auto"
      />

      <form onSubmit={handleSubmit(onSubmit)}>
        <FormControl isRequired>
          <FormLabel htmlFor="username" color="primary.500">
            Username
          </FormLabel>
          <InputGroup>
            <InputLeftElement
              pointerEvents="none"
              children={<EmailIcon color="gray.300" />}
            />
            <Input
              {...register("username", { required: true })}
              id="username"
              type="text"
              variant="outline"
              bg="primary.100"
              placeholder="Enter your username"
              color="primary.500"
            />
            {errors.username && (
              <span color="red.500">This field is required</span>
            )}
          </InputGroup>
        </FormControl>

        <FormControl isRequired mt="2rem">
          <FormLabel htmlFor="password" color="primary.500">
            Password
          </FormLabel>
          <Input
            {...register("password", { required: true })}
            id="password"
            type="password"
            variant="outline"
            bg="primary.100"
            placeholder="Enter your password"
            color="primary.500"
          />
          {errors.password && (
            <span color="red.500">This field is required</span>
          )}
        </FormControl>
        <Button type="submit" size="lg" mt="2rem" width="100%">
          Login
        </Button>
      </form>
    </Box>
  );
};

export default LoginPage;
