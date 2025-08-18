import React, { useEffect, useState } from 'react';
import './Home.css';

function Home() {
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    fetch('/network_devices.json')
      .then(res => res.json())
      .then(data => setDevices(data));
  }, []);

  const total = devices.length;
  const online = devices.filter(d => d.status === "Active").length;
  const offline = total - online;

  return (
    <div className="home">
      <h1 className='home-heading'>Network Overview</h1>
      <div className="cards">
        <div className="card total">Total Devices: {total}</div>
        <div className="card online">Online: {online}</div>
        <div className="card offline">Offline: {offline}</div>
      </div>
    </div>
  );
}

export default Home;
