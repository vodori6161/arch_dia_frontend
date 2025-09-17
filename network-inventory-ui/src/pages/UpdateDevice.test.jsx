import React from 'react';
import { render, screen } from '@testing-library/react';
import UpdateDevice from './UpdateDevice';

describe('UpdateDevice', () => {
  it('renders update device form', () => {
    render(<UpdateDevice />);
    expect(screen.getByPlaceholderText(/Enter IP address/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
    expect(screen.getByText(/Update Device/i)).toBeInTheDocument();
  });
});
