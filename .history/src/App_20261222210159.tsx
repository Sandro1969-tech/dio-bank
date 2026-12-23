import { AuthProvider } from "./contexts/AuthContext";
import { useState } from "react";
import { login } from "./services/login";

function App() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleLogin = () => {
    const resultado = login(email, senha);

    if (resultado) {
      setMensagem("Bem-vindo ao DIO Bank!");
    } else {
      setMensagem("Email ou senha incorretos!");
    }
  };

  return (
    <AuthProvider>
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
    </AuthProvider>
  );
}

export default App;