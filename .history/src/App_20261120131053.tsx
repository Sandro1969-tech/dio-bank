import {
  ChakraProvider,
  Flex,
} from "@chakra-ui/react";

import { Card } from "./components/Card";

function App() {
  return (
    <ChakraProvider>
      <Flex
        height="100vh"
        justify="center"
        align="center"
        bgGradient="linear(to-r, purple.600, pink.500)"
      >
        <Card />
      </Flex>
    </ChakraProvider>
  );
}

export default App;