import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the homepage hero content', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /the freedom to create the websites you want/i })
  ).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /get started/i })).toBeInTheDocument();
});
