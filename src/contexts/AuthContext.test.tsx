import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { AuthProvider, useAuth } from "./AuthContext";

function ComponenteTeste() {
  const { autenticado, fazerLogin, fazerLogout } = useAuth();

  return (
    <div>
      <p>{autenticado ? "Logado" : "Deslogado"}</p>

      <button
        onClick={() =>
          fazerLogin("usuario@diobank.com", "123456")
        }
      >
        Entrar correto
      </button>

      <button
        onClick={() =>
          fazerLogin("usuario@diobank.com", "errada")
        }
      >
        Entrar incorreto
      </button>

      <button onClick={fazerLogout}>
        Sair
      </button>
    </div>
  );
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  localStorage.clear();
});

test("não permite login com senha incorreta", () => {
  render(
    <AuthProvider>
      <ComponenteTeste />
    </AuthProvider>
  );

  fireEvent.click(screen.getByText("Entrar incorreto"));

  expect(screen.getByText("Deslogado")).toBeInTheDocument();
  expect(localStorage.getItem("dio-bank-usuario")).toBeNull();
});

test("permite login e salva o usuário", () => {
  render(
    <AuthProvider>
      <ComponenteTeste />
    </AuthProvider>
  );

  fireEvent.click(screen.getByText("Entrar correto"));

  expect(screen.getByText("Logado")).toBeInTheDocument();
  expect(localStorage.getItem("dio-bank-usuario"))
    .not.toBeNull();
});

test("mantém o login ao recriar o componente", () => {
  const { unmount } = render(
    <AuthProvider>
      <ComponenteTeste />
    </AuthProvider>
  );

  fireEvent.click(screen.getByText("Entrar correto"));

  unmount();

  render(
    <AuthProvider>
      <ComponenteTeste />
    </AuthProvider>
  );

  expect(screen.getByText("Logado")).toBeInTheDocument();
});

test("remove o usuário ao sair", () => {
  render(
    <AuthProvider>
      <ComponenteTeste />
    </AuthProvider>
  );

  fireEvent.click(screen.getByText("Entrar correto"));
  fireEvent.click(screen.getByText("Sair"));

  expect(screen.getByText("Deslogado")).toBeInTheDocument();
  expect(localStorage.getItem("dio-bank-usuario")).toBeNull();
});