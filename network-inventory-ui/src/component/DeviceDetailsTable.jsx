// DeviceDetailsTable.jsx
// Lazily loaded table for displaying device details in SearchDevice
import React from 'react';

function DeviceDetailsTable({ device, formatUptime }) {
  return (
    <div className="device-info">
      <h3>📦 Device Details</h3>
      <table className="device-table">
        <tbody>
          <tr>
            <th>Name</th>
            <td>{device.deviceName}</td>
          </tr>
          <tr>
            <th>IP Address</th>
            <td>{device.ipAddress}</td>
          </tr>
          <tr>
            <th>Description</th>
            <td>{device.description}</td>
          </tr>
          <tr>
            <th>Time Up</th>
            <td>{formatUptime(device.timeUp)}</td>
          </tr>
          <tr>
            <th>Location</th>
            <td>{device.location}</td>
          </tr>
          <tr>
            <th>Status</th>
            <td>{device.status}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default DeviceDetailsTable;
