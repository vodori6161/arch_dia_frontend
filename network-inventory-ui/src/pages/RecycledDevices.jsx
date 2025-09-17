import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './RecycledDevices.css';
import { recycledDevice, addDevice, restoreDeviceByIp } from '../service/api';

function RecycledDevices() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [restoreId, setRestoreId] = useState(null);
  const [restoreDevice, setRestoreDevice] = useState(null);

  useEffect(() => {
    const fetchDevices = async () => {
      setLoading(true);
      try {
        const data = await recycledDevice();
        setDevices(data || []);
        console.log(data)
      } catch (err) {
        toast.error('Failed to fetch recycled devices!');
      }
      setLoading(false);
    };
    fetchDevices();
  }, []);

  const handleRestoreClick = (device) => {
    setRestoreId(device.deviceId);
    setRestoreDevice(device);
  };

  const handleRestoreConfirm = async () => {
    try {
      await addDevice(restoreDevice);
      await restoreDeviceByIp(restoreDevice.ipAddress);
      toast.success('Device restored successfully!');
      setDevices(devices.filter(d => d.deviceId !== restoreId));
      setRestoreId(null);
      setRestoreDevice(null);
    } catch (err) {
      toast.error('Failed to restore device!');
      setRestoreId(null);
      setRestoreDevice(null);
    }
  };

  const handleRestoreCancel = () => {
    setRestoreId(null);
    setRestoreDevice(null);
  };

  return (
    <div className="recycled-bg">
      <div className="recycled-card">
        <h2 className="recycled-title">Recycled Devices</h2>
        {loading ? (
          <div>Loading...</div>
        ) : devices.length === 0 ? (
          <div>No recycled devices found.</div>
        ) : (
          <table className="recycled-table">
            <thead>
              <tr>
                <th>Device Name</th>
                <th>Description</th>
                <th>Up Time</th>
                <th>IP Address</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {devices.map(device => (
                <tr key={device.deviceId}>
                  <td>{device.deviceName}</td>
                  <td>{device.description}</td>
                  <td>{device.timeUp}</td>
                  <td>{device.ipAddress}</td>
                  <td>{device.status}</td>
                  <td>
                    <button className="recycled-action-btn" onClick={() => handleRestoreClick(device)}>
                      Restore
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {restoreId && (
          <div className="modern-popup-overlay">
            <div className="modern-popup-modal">
              <div className="modern-popup-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="24" r="22" fill="#fff" stroke="#43cea2" strokeWidth="3" />
                  <path d="M16 32L32 16" stroke="#43cea2" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M16 16L32 32" stroke="#43cea2" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </div>
              <h3 className="modern-popup-title">Confirm Restore</h3>
              <p className="modern-popup-text">Are you sure you want to restore this device?</p>
              <div className="modern-popup-actions">
                <button className="modern-popup-btn restore" onClick={handleRestoreConfirm}>Restore</button>
                <button className="modern-popup-btn cancel" onClick={handleRestoreCancel}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}

export default RecycledDevices;
