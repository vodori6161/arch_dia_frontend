import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './component/Sidebar';
import NetworkStructure from './pages/NetworkStructure';
import AddDevices from './pages/AddDevices';
import DeviceDetails from './pages/DeviceDetails';
import Home from './pages/Home';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Sidebar />
        <main className="main-content">
          <Routes>
               <Route path="/" element={<Home />} />
            <Route path="/network-structure" element={<NetworkStructure />} />
            <Route path="/add-devices" element={<AddDevices />} />
            <Route path="/device-details" element={<DeviceDetails />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
