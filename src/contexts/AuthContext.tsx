import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

import { login as validarLogin } from "../services/login";

interface Usuario {
  nome: string;
  email: string;
}

interface AuthContextData {
  usuario: Usuario | null;
  autenticado: boolean;
  fazerLogin: (email: string, senha: string) => boolean;
  fazerLogout: () => void;
}

const AuthContext = createContext<AuthContextData | undefined>(
  undefined
);

interface AuthProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = "dio-bank-usuario";

// Recupera os dados salvos no navegador
const recuperarUsuario = (): Usuario | null => {
  try {
    const dados = localStorage.getItem(STORAGE_KEY);

    if (!dados) {
      return null;
    }

    const usuario: unknown = JSON.parse(dados);

    if (
      typeof usuario === "object" &&
      usuario !== null &&
      "nome" in usuario &&
      "email" in usuario &&
      typeof usuario.nome === "string" &&
      typeof usuario.email === "string"
    ) {
      return {
        nome: usuario.nome,
        email: usuario.email,
      };
    }

    return null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({
  children,
}: AuthProviderProps) => {
  const [usuario, setUsuario] = useState<Usuario | null>(
    recuperarUsuario
  );

  const fazerLogin = (
    email: string,
    senha: string
  ): boolean => {
    const resultado = validarLogin(email, senha);

    if (resultado) {
      const novoUsuario: Usuario = {
        nome: "Usuário DIO Bank",
        email,
      };

      setUsuario(novoUsuario);

      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(novoUsuario)
        );
      } catch {
        console.warn("Não foi possível salvar a sessão.");
      }

      return true;
    }

    return false;
  };

  const fazerLogout = () => {
    setUsuario(null);

    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      console.warn("Não foi possível limpar a sessão.");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        usuario,
        autenticado: usuario !== null,
        fazerLogin,
        fazerLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const contexto = useContext(AuthContext);

  if (!contexto) {
    throw new Error(
      "useAuth deve ser utilizado dentro de AuthProvider"
    );
  }

  return contexto;
};