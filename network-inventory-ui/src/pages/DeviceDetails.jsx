import React, { useEffect, useState } from 'react';
import DeviceTable from '../component/DeviceTable';
import { listofDevices } from '../service/api';


function DeviceDetails() {
  const [devices, setDevices] = useState([]);

  useEffect(() => {

    const fetchDevices = async () => {
          const data = await listofDevices();
          setDevices(data);
    };

    fetchDevices();
  }, []);

  

  return (
    <div>
      <h1>Device Details</h1>
      <DeviceTable devices={devices}/>
    </div>
  );
}

export default DeviceDetails;
