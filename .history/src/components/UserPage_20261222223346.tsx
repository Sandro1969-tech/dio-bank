import { Header } from "./Header";
import { useAuth } from "../contexts/AuthContext";

export const UserPage = () => {
  const { usuario, autenticado, fazerLogout } = useAuth();

  if (!autenticado || !usuario) {
    return null;
  }

  return (
    <div>
      <h1>DIO Bank</h1>

      <h2>Bem-vindo ao DIO Bank!</h2>

      <h3>Informações do usuário</h3>

      <p>Nome: {usuario.nome}</p>

      <p>Email: {usuario.email}</p>

      <button onClick={fazerLogout}>
        Sair
      </button>
    </div>
  );
};
