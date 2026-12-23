import { UserPage } from "./components/UserPage";
import { useState } from "react";
import {
  AuthProvider,
  useAuth,
} from "./contexts/AuthContext";

function ConteudoApp() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const {
    usuario,
    autenticado,
    fazerLogin,
    fazerLogout,
  } = useAuth();

  const handleLogin = () => {
    const resultado = fazerLogin(email, senha);

    if (resultado) {
      setMensagem("");
      setSenha("");
    } else {
      setMensagem("Email ou senha incorretos!");
    }
  };

  if (autenticado) {
    return (
      <div>
        <h1>DIO Bank</h1>

        <h2>Bem-vindo ao DIO Bank!</h2>

        <p>Nome: {usuario?.nome}</p>
        <p>Email: {usuario?.email}</p>

        <button onClick={fazerLogout}>
          Sair
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>DIO Bank</h1>

      <div>
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="senha">Senha:</label>
        <input
          id="senha"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
      </div>

      <button onClick={handleLogin}>
        Entrar
      </button>

      <p role="status">{mensagem}</p>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <ConteudoApp />
    </AuthProvider>
  );
}

export default App;