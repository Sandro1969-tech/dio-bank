import { Box, Flex, Text } from "@chakra-ui/react";

export const Header = () => {
  return (
    <Box
      as="header"
      width="100%"
      background="linear-gradient(110deg, #0B1026 0%, #1E2A68 55%, #5B21B6 100%)"
      color="white"
      boxShadow="0 6px 24px rgba(27, 20, 86, 0.25)"
    >
      <Flex
        maxWidth="1200px"
        margin="0 auto"
        padding="20px"
        alignItems="center"
        gap="16px"
      >
        <Flex
          width="52px"
          height="52px"
          borderRadius="16px"
          background="#A78BFA"
          alignItems="center"
          justifyContent="center"
          boxShadow="0 4px 18px rgba(167, 139, 250, 0.35)"
        >
          <Text
            fontSize="28px"
            fontWeight="bold"
            color="#171440"
          >
            D
          </Text>
        </Flex>

        <Box>
          <Text
            as="h1"
            fontSize="28px"
            fontWeight="bold"
            letterSpacing="1px"
          >
            DIO Bank
          </Text>

          <Text
            fontSize="12px"
            color="#DDD6FE"
          >
            Seu futuro começa aqui
          </Text>
        </Box>
      </Flex>
    </Box>
  );
};