import React from 'react';
import './DeviceTable.css';

function DeviceTable({ devices }) {
  return (
    <table className="device-table">
      <thead>
        <tr>
          <th>Device Name</th>
          <th>IP Address</th>
          <th>Location</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {devices.map((device, index) => (
          <tr key={index}>
            <td>{device.device_name}</td>
            <td>{device.ip_address}</td>
            <td>{device.location}</td>
            <td>{device.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DeviceTable;
