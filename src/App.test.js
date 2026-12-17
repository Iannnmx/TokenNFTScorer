// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TokenNFTScorer title', () => {
    render(<App />);
    const titleElement = screen.getByText(/TokenNFTScorer/i);
    expect(titleElement).toBeInTheDocument();
});
