import { useState } from "react";

import {
  Box,
  Center,
  Input,
  Text,
} from "@chakra-ui/react";

import { login } from "../services/login";
import { Button } from "./Button";

export const Card = () => {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleLogin = () => {
    const resultado = login(email, senha);

    if (resultado) {
      setMensagem("Bem-vindo ao DIO Bank!");
    } else {
      setMensagem("Email ou senha incorretos!");
    }
  };

  return (
    <Box
      bg="white"
      p="30px"
      borderRadius="16px"
      boxShadow="lg"
      width="400px"
      maxW="100%"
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
        aria-label="E-mail"
        placeholder="Digite seu e-mail"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        mb="10px"
      />

      <Input
        aria-label="Senha"
        placeholder="Digite sua senha"
        type="password"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        mb="20px"
      />

      <Button
        text="Entrar"
        onClick={handleLogin}
      />

      {mensagem && (
        <Text
          mt="15px"
          color="purple.600"
          textAlign="center"
          role="status"
        >
          {mensagem}
        </Text>
      )}
    </Box>
  );
};