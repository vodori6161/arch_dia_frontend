import React from 'react';
import './DeviceTable.css';
import { FaCheckCircle, FaTimesCircle, FaTools } from 'react-icons/fa';

function formatUptime(ms) {
  if (!ms || isNaN(ms) || ms < 0) return '0 hrs 0 mins';
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  let minutes = Math.floor((totalSeconds % 3600) / 60);
  // If ms is less than 1 minute but more than 0, show 1 min
  if (ms > 0 && ms < 60000) minutes = 1;
  return `${hours} hrs ${minutes} mins`;
}

function DeviceTable({ devices, filterStatus }) {
  // Determine message based on filterStatus
  let emptyMsg = 'No devices found.';
  if (filterStatus === 'online') emptyMsg = 'No device online.';
  else if (filterStatus === 'offline') emptyMsg = 'No device offline.';
  else if (filterStatus === 'maintenance') emptyMsg = 'No device in maintenance.';
  else if (filterStatus === null || filterStatus === undefined) emptyMsg = 'No devices found.';

  return (
    <div className="device-table-wrapper">
      {(!devices || devices.length === 0) ? (
        <div className="device-empty-animated">
          <svg width="60" height="60" viewBox="0 0 60 60" style={{ marginBottom: 12 }}>
            <circle cx="30" cy="30" r="28" fill="#f5f5f5" stroke="#e0e0e0" strokeWidth="2" />
            <text x="30" y="36" textAnchor="middle" fill="#bdbdbd" fontSize="18" fontFamily="Segoe UI">:(</text>
          </svg>
          <div style={{ textAlign: 'center', color: '#888', fontSize: '1.15rem', fontWeight: 500, animation: 'fadeIn 1s' }}>{emptyMsg}</div>
        </div>
      ) : (
        <table className="device-table">
          <thead>
            <tr>
              <th>Device Name</th>
              <th>Description</th>
              <th>Up Time</th>
              <th>IP Address</th>
              <th>Status</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            {devices.map((device, index) => {
              // Convert timeUp to integer milliseconds
              let timeUpInt = 0;
              if (typeof device.timeUp === 'string' || typeof device.timeUp === 'number') {
                const parsed = parseInt(device.timeUp, 10);
                if (!isNaN(parsed)) {
                  timeUpInt = parsed;
                }
              }
              // Status icon
              const status = (device.status || '').toLowerCase();
              let statusIcon = null;
              let statusColor = '#333';
              if (status === 'online') {
                statusIcon = <FaCheckCircle style={{ color: '#43cea2', marginRight: '7px', fontSize: '1.1rem' }} />;
                statusColor = '#43cea2';
              } else if (status === 'offline') {
                statusIcon = <FaTimesCircle style={{ color: '#d93025', marginRight: '7px', fontSize: '1.1rem' }} />;
                statusColor = '#d93025';
              } else if (status.includes('maintenance')) {
                statusIcon = <FaTools style={{ color: '#ffa726', marginRight: '7px', fontSize: '1.1rem' }} />;
                statusColor = '#ffa726';
              }
              return (
                <tr key={index}>
                  <td className="device-name-cell">{device.deviceName}</td>
                  <td>{device.description}</td>
                  <td>{formatUptime(timeUpInt)}</td>
                  <td>{device.ipAddress}</td>
                  <td>
                    <span className="status-badge" style={{ background: '#f6fafd', color: statusColor, fontWeight: 600, display: 'inline-flex', alignItems: 'center', minWidth: '90px' }}>
                      {statusIcon}
                      {device.status}
                    </span>
                  </td>
                  <td>{device.location}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DeviceTable;
