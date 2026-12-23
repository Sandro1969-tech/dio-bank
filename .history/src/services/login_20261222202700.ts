export const login = (
  email: string,
  senha: string
): boolean => {

  const emailCorreto = "usuario@diobank.com";
  const senhaCorreta = "123456";

  if (
    email === emailCorreto &&
    senha === senhaCorreta
  ) {
    return true;
  }

  return false;
};