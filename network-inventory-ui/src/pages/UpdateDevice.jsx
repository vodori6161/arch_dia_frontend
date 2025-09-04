
import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './AddDevices.css';
import { searchDevice, updateDevice } from '../service/api';

function UpdateDevice() {
  const [ip, setIp] = useState('');
  const [device, setDevice] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);


  const handleSearch = async (e) => {
    e.preventDefault();
    if (!ip) return;
    setLoading(true);
    setError('');
    setDevice(null);
    try {
      const result = await searchDevice(ip);
      if (result && result.ipAddress) {
        setDevice(result);
      } else {
        setError('Device not found');
      }
    } catch (e) {
      setError('Error searching device');
    }
    setLoading(false);
  };


  const handleChange = (e) => {
    setDevice({ ...device, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateDevice(device.ipAddress, device);
      toast.success('Device updated successfully!');
      
    } catch (err) {
      toast.error('Failed to update device!');
    }
  };

  return (
    <div className="add-device-bg">
      <div className="add-device-card">
        <h2 className="add-device-title">Update Device</h2>
        <form onSubmit={handleSearch} className="add-device-form">
          <div className="add-device-field">
            <label>
              Search by IP Address
              <input
                type="text"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                className="add-device-input"
                placeholder="Enter IP address"
                required
              />
            </label>
          </div>
          <button type="submit" className="add-device-btn" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
        {error && <div className="add-device-error">{error}</div>}
        {device && (
          <form onSubmit={handleUpdate} className="add-device-form" style={{marginTop: 24}}>
            <div className="add-device-field">
              <label>
                Device Name
                <input
                  type="text"
                  name="deviceName"
                  value={device.deviceName || ''}
                  onChange={handleChange}
                  className="add-device-input"
                  required
                />
              </label>
            </div>
            <div className="add-device-field">
              <label>
                Description
                <input
                  type="text"
                  name="description"
                  value={device.description || ''}
                  onChange={handleChange}
                  className="add-device-input"
                  required
                  disabled
                />
              </label>
            </div>
            <div className="add-device-field">
              <label>
                 Up Time
                <input
                  type="text"
                  name="timeUp"
                  value={device.timeUp || ''}
                  onChange={handleChange}
                  className="add-device-input"
                  required
                  disabled
                />
              </label>
            </div>
           
            <div className="add-device-field">
              <label>
                IP Address
                <input
                  type="text"
                  name="ipAddress"
                  value={device.ipAddress || ''}
                  onChange={handleChange}
                  className="add-device-input"
                  required
                  disabled
                />
              </label>
            </div>
           
            <div className="add-device-field">
              <label>
                Status
                <select
                  name="status"
                  value={device.status || ''}
                  onChange={handleChange}
                  required
                  className="add-device-input">
                  <option value="">-- Select Status --</option>
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                  <option value="Under Maintenance">Under Maintenance</option>
                </select>
              </label>
            </div>

             <div className="add-device-field">
              <label>
                Location
                <input
                  type="text"
                  name="location"
                  value={device.location || ''}
                  onChange={handleChange}
                  className="add-device-input"
                  required
                />
              </label>
            </div>
            <button type="submit" className="add-device-btn">Update Device</button>
          </form>
        )}
      </div>
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}

export default UpdateDevice;
