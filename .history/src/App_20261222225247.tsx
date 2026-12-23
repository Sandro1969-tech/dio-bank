import { useState } from "react";
import {
  AuthProvider,
  useAuth,
} from "./contexts/AuthContext";

import { UserPage } from "./components/UserPage";
import { Header } from "./components/Header";

function ConteudoApp() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const { autenticado, fazerLogin } = useAuth();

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
    return <UserPage />;
  }

  return (
    <div>
      <Header />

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