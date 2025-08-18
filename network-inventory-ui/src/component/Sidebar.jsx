import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
  return (
    <nav className="sidebar">
      <h2>Network Dashboard</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/network-structure">Network Structure</Link></li>
        <li><Link to="/add-devices">Add Devices</Link></li>
        <li><Link to="/device-details">Device Details</Link></li>
      </ul>
    </nav>
  );
}

export default Sidebar;
