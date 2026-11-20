import { Button as ChakraButton } from "@chakra-ui/react";

interface IButton {
  text: string;
  onClick: () => void;
}

export const Button = ({
  text,
  onClick,
}: IButton) => {
  return (
    <ChakraButton
      colorScheme="purple"
      width="100%"
      size="lg"
      onClick={onClick}
    >
      {text}
    </ChakraButton>
  );
};