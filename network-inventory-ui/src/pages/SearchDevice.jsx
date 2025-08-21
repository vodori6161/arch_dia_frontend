import React, { useState } from 'react';
import './SearchDevice.css';

function SearchDevice() {
  const [ipAddress, setIpAddress] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Searching for device with IP:', ipAddress);
    // You can add logic here later
  };

  return (
    <div className="search-device-form">
      <h2>Search Device by IP</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter IP address"
          value={ipAddress}
          onChange={(e) => setIpAddress(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </div>
  );
}

export default SearchDevice;
