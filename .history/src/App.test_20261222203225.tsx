import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

test('deve exibir o título DIO Bank', () => {
  render(<App />);

  const titulo = screen.getByText(/DIO Bank/i);

  expect(titulo).toBeInTheDocument();
});