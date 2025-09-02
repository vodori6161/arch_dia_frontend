import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-bg">
      <div className="home-card">
        <img src="/logo.png" alt="App Logo" className="home-logo" />
        <h1 className="home-title">Network Inventory</h1>
        <p className="home-subtitle">Manage your network assets with ease and clarity</p>
        <div className="home-options">
          <button className="home-btn" onClick={() => navigate('/login')}>Login</button>
        </div>
      </div>
    </div>
  );
}

export default Home;
