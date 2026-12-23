

export const Header = () => {
  const { autenticado, fazerLogout } = useAuth();

  return (
    <header>
      <h1>DIO Bank</h1>
      {autenticado && (
        <button onClick={fazerLogout}>
          Sair
        </button>
      )}
    </header>
  );
};
