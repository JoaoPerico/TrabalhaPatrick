import { render, screen } from '@testing-library/react';
import App from './App';

test('renderiza o título da aplicação', () => {
  render(<App />);
  const title = screen.getByText(/Lista de Tarefas/i);
  expect(title).toBeInTheDocument();
});