import {
  Box,
  Center,
  Input,
  Text,
} from "@chakra-ui/react";

import { login } from "../services/login";
import { Button } from "./Button";

export const Card = () => {
  return (
    <Box
      bg="white"
      p="30px"
      borderRadius="16px"
      boxShadow="lg"
      width="400px"
    >
      <Center mb="20px">
        <Text
          fontSize="2xl"
          fontWeight="bold"
          color="purple.600"
        >
          DIO Bank
        </Text>
      </Center>

      <Input
        placeholder="Digite seu e-mail"
        mb="10px"
      />

      <Input
        placeholder="Digite sua senha"
        type="password"
        mb="20px"
      />

      <Button
        text="Entrar"
        onClick={login}
      />
    </Box>
  );
};