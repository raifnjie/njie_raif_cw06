import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders Hello World', () => {
  render(<App />);
  expect(screen.getByText('Hello World!')).toBeInTheDocument();
});

test('counter starts at 5 and increments', () => {
  render(<App />);
  expect(screen.getByText('5')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Increment'));
  expect(screen.getByText('6')).toBeInTheDocument();
});

test('search filters the list (case-insensitive, trimmed)', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText('Search produce'), { target: { value: '  APP ' } });
  expect(screen.getByText('Apple')).toBeInTheDocument();
  expect(screen.queryByText('Banana')).not.toBeInTheDocument();
});

test('search and type filter work together', () => {
  render(<App />);
  fireEvent.click(screen.getByText('Vegetables'));
  expect(screen.getByText('Carrot')).toBeInTheDocument();
  expect(screen.queryByText('Apple')).not.toBeInTheDocument();

  // "app" + Vegetable -> no matches
  fireEvent.change(screen.getByLabelText('Search produce'), { target: { value: 'app' } });
  expect(screen.getByText('No produce matches your filters.')).toBeInTheDocument();

  // Back to All -> Apple shows again
  fireEvent.click(screen.getByText('All', { selector: 'a' }));
  expect(screen.getByText('Apple')).toBeInTheDocument();
});
