
// DeviceDetails.jsx
// This component displays a summary and table of all network devices, including their status.
// It fetches device data from the API and shows counts for total, online, offline, and maintenance devices.

import React, { useEffect, useState } from 'react';
import DeviceTable from '../component/DeviceTable';
import { listofDevices } from '../service/api';
import './DeviceDetails.css';
import { FaCheckCircle, FaTimesCircle, FaTools, FaServer } from 'react-icons/fa';


function DeviceDetails() {
  // State to hold the list of devices
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  // State for filtering table by status
  const [filterStatus, setFilterStatus] = useState(null);

  // Fetch device data from the API when the component mounts
  useEffect(() => {
    const fetchDevices = async () => {
      setLoading(true);
      const data = await listofDevices();
      setDevices(data);
      setTimeout(() => setLoading(false), 1000);
    };
    fetchDevices();
  }, []);

  // Calculate device counts by status
  const totalCount = devices.length;
  const onlineCount = devices.filter(d => (d.status || '').toLowerCase() === 'online').length;
  const offlineCount = devices.filter(d => (d.status || '').toLowerCase() === 'offline').length;
  const maintenanceCount = devices.filter(d => (d.status || '').toLowerCase().includes('under maintenance')).length;


  // Filter devices for table based on filterStatus
  const getFilteredDevices = () => {
    if (!filterStatus) return devices;
    if (filterStatus === 'online') return devices.filter(d => (d.status || '').toLowerCase() === 'online');
    if (filterStatus === 'offline') return devices.filter(d => (d.status || '').toLowerCase() === 'offline');
    if (filterStatus === 'maintenance') return devices.filter(d => (d.status || '').toLowerCase().includes('under maintenance'));
    return devices;
  };

  return (
    <div>
      <h1 style={{ textAlign: 'center', marginBottom: '24px' }}>Device Details</h1>
      {loading ? (
        <div className="device-details-loading-card">
          <div className="login-spinner">
            <div></div><div></div><div></div><div></div>
          </div>
          <div style={{marginTop:18, fontSize:18, color:'#43cea2', fontWeight:600}}>Loading devices...</div>
        </div>
      ) : (
        <>
          <div className="device-status-cards">
            <div className="device-status-card" onClick={() => setFilterStatus(null)} style={{ cursor: 'pointer' }}>
              <FaServer className="status-icon" style={{ color: '#1976d2' }} />
              <div className="status-label">Total Devices</div>
              <div className="status-count">{totalCount}</div>
            </div>
            <div className="device-status-card" onClick={() => setFilterStatus('online')} style={{ cursor: 'pointer' }}>
              <FaCheckCircle className="status-icon device-status-online" />
              <div className="status-label">Online</div>
              <div className="status-count">{onlineCount}</div>
            </div>
            <div className="device-status-card" onClick={() => setFilterStatus('offline')} style={{ cursor: 'pointer' }}>
              <FaTimesCircle className="status-icon device-status-offline" />
              <div className="status-label">Offline</div>
              <div className="status-count">{offlineCount}</div>
            </div>
            <div className="device-status-card" onClick={() => setFilterStatus('maintenance')} style={{ cursor: 'pointer' }}>
              <FaTools className="status-icon device-status-maintenance" />
              <div className="status-label">Maintenance</div>
              <div className="status-count">{maintenanceCount}</div>
            </div>
          </div>
          <DeviceTable devices={getFilteredDevices()} filterStatus={filterStatus} />
        </>
      )}
    </div>
  );
}

export default DeviceDetails;
