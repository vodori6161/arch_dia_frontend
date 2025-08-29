import React from 'react';
import './DeviceTable.css';

function DeviceTable({ devices }) {
  return (
    <table className="device-table">
      <thead>
        <tr>
          <th>Device Name</th>
          <th>Description</th>
          <th>Time Up</th>
          <th>IP Address</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {devices.map((device, index) => (
          <tr key={index}>
            <td>{device.deviceName}</td>
            <td>{device.description}</td>
            <td>{device.timeUp}</td>
                <td>{device.ipAddress}</td>
            <td>{device.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DeviceTable;
