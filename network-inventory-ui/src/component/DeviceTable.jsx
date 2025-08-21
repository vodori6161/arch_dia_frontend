import React from 'react';
import './DeviceTable.css';

function DeviceTable({ devices }) {
  return (
    <table className="device-table">
      <thead>
        <tr>
          <th>Device Name</th>
          <th>Serial Number</th>
          <th>Type</th>
          <th>IP Address</th>
          <th>Location</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {devices.map((device, index) => (
          <tr key={index}>
            <td>{device.deviceName}</td>
            <td>{device.serialNumber}</td>
            <td>{device.type}</td>
                <td>{device.ipAddress}</td>
            <td>{device.location}</td>
            <td>{device.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DeviceTable;
