import React, { useEffect, useState } from 'react';
import DeviceTable from '../component/DeviceTable';

function DeviceDetails() {
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    fetch('/network_devices.json')
      .then(res => res.json())
      .then(data => setDevices(data));
  }, []);

  return (
    <div>
      <h1>Device Details</h1>
      <DeviceTable devices={devices}/>
    </div>
  );
}

export default DeviceDetails;
