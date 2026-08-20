import { render, screen } from '@testing-library/react';
import App from './App';

test('renders login screen when there is no saved session', async () => {
  localStorage.removeItem('token');
  render(<App />);
  expect(await screen.findByText(/SRTOS QLD Login/i)).toBeInTheDocument();
});
