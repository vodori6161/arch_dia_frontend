import React from 'react';
import { render, screen } from '@testing-library/react';
import DeviceDetailsTable from './DeviceDetailsTable';

describe('DeviceDetailsTable', () => {
  it('renders device details table', () => {
    const device = {
      deviceName: 'Router',
      ipAddress: '192.168.1.1',
      description: 'Main router',
      timeUp: 3600000,
      location: 'Server Room',
      status: 'Active',
    };
    const formatUptime = jest.fn(() => '1h 0m');
    render(<DeviceDetailsTable device={device} formatUptime={formatUptime} />);
    expect(screen.getByText(/Device Details/i)).toBeInTheDocument();
    expect(screen.getByText('Router')).toBeInTheDocument();
    expect(screen.getByText('192.168.1.1')).toBeInTheDocument();
    expect(screen.getByText('Main router')).toBeInTheDocument();
    expect(screen.getByText('1h 0m')).toBeInTheDocument();
    expect(screen.getByText('Server Room')).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();
  });
});
