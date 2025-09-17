import React, { useState, Suspense, lazy } from 'react';

import './SearchDevice.css';
import './SearchDeviceSpinner.css';
import { searchDevice } from '../service/api';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Lazy load DeviceDetailsTable component
const DeviceDetailsTable = lazy(() => import('../component/DeviceDetailsTable'));


function SearchDevice() {
  const [ipAddress, setIpAddress] = useState('');
  const [device, setDevice] = useState(null);
  const [, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await searchDevice(ipAddress);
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

      {/* Lazy load device details table if device is found */}
      {device && Object.keys(device).length > 0 && (
        <Suspense fallback={
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '180px' }}>
            <div className="lds-ring" style={{ marginBottom: 16 }}>
              <div></div><div></div><div></div><div></div>
            </div>
            <span style={{ fontSize: 18, color: '#1976d2', fontWeight: 500 }}>Loading device details...</span>
          </div>
        }>
          <DeviceDetailsTable device={device} formatUptime={formatUptime} />
        </Suspense>
      )}
    </div>
  );
}

export default SearchDevice;
