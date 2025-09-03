import React, { useState } from 'react';
import './SearchDevice.css';
import { searchDevice } from '../service/api';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function SearchDevice() {
  const [ipAddress, setIpAddress] = useState('');
  const [device, setDevice] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await searchDevice(ipAddress);
      console.log('Search result:', result); // Debugging

      // Validate: must have required fields
      if (
        result &&
        Object.keys(result).length > 0 &&
        result.deviceName &&
        result.ipAddress
      ) {
        setDevice(result);
        setError('');
      } else {
        throw new Error('Device not found');
      }
    } catch (err) {
      setDevice(null);
      setError('Device not found');
      toast.error(` Device not found for IP: ${ipAddress}`, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    }
  };

  // Helper to convert ms to hours and minutes
  const formatUptime = (ms) => {
    if (!ms || isNaN(ms)) return '-';
    const totalMinutes = Math.floor(ms / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="search-device-container">
      {/* Toast container always available */}
      <ToastContainer />

      <h2>🔍 Search Device by IP</h2>

      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Enter IP address"
          value={ipAddress}
          onChange={(e) => setIpAddress(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {/* Only render table if device has valid data */}
      {device && Object.keys(device).length > 0 && (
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
      )}
    </div>
  );
}

export default SearchDevice;
