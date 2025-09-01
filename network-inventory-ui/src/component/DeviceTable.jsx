import React from 'react';
import './DeviceTable.css';

function formatUptime(ms) {
  const totalMinutes = Math.floor(ms / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours} hrs ${minutes} mins`;
}

function DeviceTable({ devices }) {
  return (
    <div className="device-table-wrapper">
      <table className="device-table">
        <thead>
          <tr>
            <th>Device Name</th>
            <th>Description</th>
            <th>Up Time</th>
            <th>IP Address</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {devices.map((device, index) => (
            <tr key={index}>
              <td>{device.deviceName}</td>
              <td>{device.description}</td>
              <td>{formatUptime(device.timeUp)}</td>
              <td>{device.ipAddress}</td>
              <td>{device.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DeviceTable;
