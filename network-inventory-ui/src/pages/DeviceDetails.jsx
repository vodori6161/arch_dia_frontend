import React, { useEffect, useState } from 'react';
import DeviceTable from '../component/DeviceTable';
import { listofDevices } from '../service/api';
import './DeviceDetails.css';
import { FaCheckCircle, FaTimesCircle, FaTools, FaServer } from 'react-icons/fa';


function DeviceDetails() {
  const [devices, setDevices] = useState([]);

  useEffect(() => {

    const fetchDevices = async () => {
          const data = await listofDevices();
          setDevices(data);
    };

    fetchDevices();
  }, []);

  

  // Count devices by status
  const totalCount = devices.length;
  const onlineCount = devices.filter(d => (d.status || '').toLowerCase() === 'online').length;
  const offlineCount = devices.filter(d => (d.status || '').toLowerCase() === 'offline').length;
  const maintenanceCount = devices.filter(d => (d.status || '').toLowerCase().includes('maintenance')).length;

  return (
    <div>
      <h1 style={{ textAlign: 'center', marginBottom: '24px' }}>Device Details</h1>

      <div className="device-status-cards">
        <div className="device-status-card">
          <FaServer className="status-icon" style={{ color: '#1976d2' }} />
          <div className="status-label">Total Devices</div>
          <div className="status-count">{totalCount}</div>
        </div>
        <div className="device-status-card">
          <FaCheckCircle className="status-icon device-status-online" />
          <div className="status-label">Online</div>
          <div className="status-count">{onlineCount}</div>
        </div>
        <div className="device-status-card">
          <FaTimesCircle className="status-icon device-status-offline" />
          <div className="status-label">Offline</div>
          <div className="status-count">{offlineCount}</div>
        </div>
        <div className="device-status-card">
          <FaTools className="status-icon device-status-maintenance" />
          <div className="status-label">Maintenance</div>
          <div className="status-count">{maintenanceCount}</div>
        </div>
      </div>

      <DeviceTable devices={devices}/>
    </div>
  );
}

export default DeviceDetails;
