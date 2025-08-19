import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './component/Sidebar';
import NetworkStructure from './pages/NetworkStructure';
import AddDevices from './pages/AddDevices';
import DeviceDetails from './pages/DeviceDetails';
import Home from './pages/Home';
import './App.css';
import SearchDevice from './pages/SearchDevice';
import Footer from './component/Footer';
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
            <Route path = "/search-device" element={<SearchDevice/>}/>
          </Routes>
        </main>
        <Footer/>
      </div>
    </Router>
  );
}

export default App;
