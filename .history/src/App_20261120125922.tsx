import { login } from "./services/login";

function App() {
  return (
    <div>
      <h1>DIO Bank</h1>

      <button onClick={login}>
        Entrar
      </button>
    </div>
  );
}

export default App;