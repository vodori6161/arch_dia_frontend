import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './DeleteDevice.css';
import { searchDevice, deleteDevice } from '../service/api';

function DeleteDevice() {
  const [ip, setIp] = useState('');
  const [device, setDevice] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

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

  const handleDelete = async () => {
    try {
      await deleteDevice(device.ipAddress);
      toast.success('Device deleted successfully!');
      setDevice(null);
      setIp('');
      setShowConfirm(false);
    } catch (err) {
      toast.error('Failed to delete device!');
      setShowConfirm(false);
    }
  };

  return (
    <div className="delete-device-bg">
      <div className="delete-device-card">
        <h2 className="delete-device-title">Delete Device</h2>
        <form onSubmit={handleSearch} className="delete-device-form">
          <div className="delete-device-field">
            <label>
              Search by IP Address
              <input
                type="text"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                className="delete-device-input"
                placeholder="Enter IP address"
                required
              />
            </label>
          </div>
          <button type="submit" className="delete-device-btn" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
        {error && <div className="delete-device-error">{error}</div>}
        {device && (
          <div style={{marginTop: 24}}>
            <div className="delete-device-field">
              <label>
                Device Name
                <input
                  type="text"
                  value={device.deviceName || ''}
                  className="delete-device-input"
                  disabled
                />
              </label>
            </div>
            <div className="delete-device-field">
              <label>
                IP Address
                <input
                  type="text"
                  value={device.ipAddress || ''}
                  className="delete-device-input"
                  disabled
                />
              </label>
            </div>
            <div className="delete-device-field">
              <label>
                Status
                <input
                  type="text"
                  value={device.status || ''}
                  className="delete-device-input"
                  disabled
                />
              </label>
            </div>
            <button type="button" className="delete-device-btn" onClick={() => setShowConfirm(true)}>
              Delete Device
            </button>
            {showConfirm && (
              <div className="popup-overlay">
                <div className="popup-modal">
                  <p style={{marginBottom:20}}>Are you sure you want to delete this device?</p>
                  <button className="delete-device-btn" style={{width:'100%'}} onClick={handleDelete}>Yes</button>
                  <button className="delete-device-btn" style={{background:'#888',marginTop:10}} onClick={()=>setShowConfirm(false)}>No</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}

export default DeleteDevice;
