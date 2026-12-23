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

export const AuthProvider = ({
  children,
}: AuthProviderProps) => {
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  const fazerLogin = (
    email: string,
    senha: string
  ): boolean => {
    const resultado = validarLogin(email, senha);

    if (resultado) {
      setUsuario({
        nome: "Usuário DIO Bank",
        email,
      });

      return true;
    }

    return false;
  };

  const fazerLogout = () => {
    setUsuario(null);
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