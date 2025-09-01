import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';


function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-bg">
      <div className="home-card">
     
        <h1 className="home-title">Network Inventory</h1>
        <p className="home-subtitle">Choose your role to begin</p>
        <div className="home-options">
          <button className="home-btn" onClick={() => navigate('/login/networkadmin')}>Network Admin</button>
          <button className="home-btn" onClick={() => navigate('/login/admin')}>Admin</button>
          <button className="home-btn" onClick={() => navigate('/login/user')}>User</button>
        </div>
      </div>
    </div>
  );
}

export default Home;
