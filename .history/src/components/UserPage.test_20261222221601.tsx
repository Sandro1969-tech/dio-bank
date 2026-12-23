import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";

import { AuthProvider } from "../contexts/AuthContext";
import { UserPage } from "./UserPage";

const STORAGE_KEY = "dio-bank-usuario";

const usuarioTeste = {
  nome: "Usuário DIO Bank",
  email: "usuario@diobank.com",
};

beforeEach(() => {
  localStorage.removeItem(STORAGE_KEY);
});

afterEach(() => {
  localStorage.removeItem(STORAGE_KEY);
});

test("não exibe a página para usuário deslogado", () => {
  render(
    <AuthProvider>
      <UserPage />
    </AuthProvider>
  );

  expect(
    screen.queryByText("Informações do usuário")
  ).not.toBeInTheDocument();
});

test("exibe nome e email para usuário logado", () => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(usuarioTeste)
  );

  render(
    <AuthProvider>
      <UserPage />
    </AuthProvider>
  );

  expect(
    screen.getByText("Nome: Usuário DIO Bank")
  ).toBeInTheDocument();

  expect(
    screen.getByText("Email: usuario@diobank.com")
  ).toBeInTheDocument();
});

test("permite sair da página do usuário", () => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(usuarioTeste)
  );

  render(
    <AuthProvider>
      <UserPage />
    </AuthProvider>
  );

  fireEvent.click(
    screen.getByRole("button", { name: "Sair" })
  );

  expect(
    screen.queryByText("Informações do usuário")
  ).not.toBeInTheDocument();

  expect(
    localStorage.getItem(STORAGE_KEY)
  ).toBeNull();
});