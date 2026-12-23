import { login } from "./login";

describe("Validação de login", () => {

  test("Deve permitir login com email e senha corretos", () => {
    const resultado = login(
      "usuario@diobank.com",
      "123456"
    );

    expect(resultado).toBe(true);
  });

  test("Deve impedir login com senha incorreta", () => {
    const resultado = login(
      "usuario@diobank.com",
      "senhaerrada"
    );

    expect(resultado).toBe(false);
  });

  test("Deve impedir login com email incorreto", () => {
    const resultado = login(
      "emailerrado@gmail.com",
      "123456"
    );

    expect(resultado).toBe(false);
  });

});