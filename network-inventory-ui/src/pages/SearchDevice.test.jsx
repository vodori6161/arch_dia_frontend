import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import SearchDevice from './SearchDevice';
import * as api from '../service/api';

jest.mock('../service/api');

describe('SearchDevice', () => {
  it('renders input and button', () => {
    render(<SearchDevice />);
    expect(screen.getByPlaceholderText(/Enter IP address/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
  });

  it('shows device details on successful search', async () => {
    api.searchDevice.mockResolvedValue({ deviceName: 'Router', ipAddress: '192.168.1.1' });
    render(<SearchDevice />);
    fireEvent.change(screen.getByPlaceholderText(/Enter IP address/i), { target: { value: '192.168.1.1' } });
    fireEvent.click(screen.getByRole('button', { name: /search/i }));
    await waitFor(() => expect(screen.getByText(/Router/)).toBeInTheDocument());
  });

  it('shows error toast on failed search', async () => {
    api.searchDevice.mockRejectedValue(new Error('Device not found'));
    render(<SearchDevice />);
    fireEvent.change(screen.getByPlaceholderText(/Enter IP address/i), { target: { value: '10.0.0.1' } });
    fireEvent.click(screen.getByRole('button', { name: /search/i }));
    await waitFor(() => expect(screen.getByText(/Device not found for IP: 10.0.0.1/)).toBeInTheDocument());
  });
});
