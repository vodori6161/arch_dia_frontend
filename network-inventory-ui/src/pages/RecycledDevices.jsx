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
          <div className="popup-overlay">
            <div className="popup-modal">
              <p style={{marginBottom:20}}>Are you sure you want to restore this device?</p>
              <button className="recycled-action-btn" onClick={handleRestoreConfirm}>Yes</button>
              <button className="recycled-action-btn" onClick={handleRestoreCancel}>No</button>
            </div>
          </div>
        )}
      </div>
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}

export default RecycledDevices;
