import React from 'react';
import './DeviceTable.css';

function formatUptime(ms) {
  if (!ms || isNaN(ms) || ms < 0) return '0 hrs 0 mins';
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  let minutes = Math.floor((totalSeconds % 3600) / 60);
  // If ms is less than 1 minute but more than 0, show 1 min
  if (ms > 0 && ms < 60000) minutes = 1;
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
            return (
              <tr key={index}>
                <td>{device.deviceName}</td>
                <td>{device.description}</td>
                <td>{formatUptime(timeUpInt)}</td>
                <td>{device.ipAddress}</td>
                <td>{device.status}</td>
                <td>{device.location}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default DeviceTable;
