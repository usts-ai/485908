import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le titre SiamLink', () => {
  render(<App />);
  const titleElement = screen.getByText(/Siam/i);
  expect(titleElement).toBeInTheDocument();
});
