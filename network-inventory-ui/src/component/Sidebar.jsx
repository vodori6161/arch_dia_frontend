import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaNetworkWired, FaPlusCircle, FaServer, FaSearch } from 'react-icons/fa';
import './Sidebar.css';

function Sidebar() {
  return (
    <nav className="sidebar">
      <h2 className="sidebar-title">🌐 Network Dashboard</h2>
      <ul className="sidebar-list">
        <li>
          <Link to="/">
            <FaHome className="sidebar-icon" />
            Home
          </Link>
        </li>
        <li>
          <Link to="/network-structure">
            <FaNetworkWired className="sidebar-icon" />
            Network Structure
          </Link>
        </li>
        <li>
          <Link to="/add-devices">
            <FaPlusCircle className="sidebar-icon" />
            Add Devices
          </Link>
        </li>
        <li>
          <Link to="/device-details">
            <FaServer className="sidebar-icon" />
            Device Details
          </Link>
        </li>
        <li>
          <Link to="/search-device">
            <FaSearch className="sidebar-icon" />
            Search Device
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Sidebar;
