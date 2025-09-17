// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Public pages
import Home from './pages/Home';
import Login from './pages/Login';
//import AdminLogin from './pages/AdminLogin';
//import UserLogin from './pages/UserLogin';

// Dashboard pages
import NetworkStructure from './pages/NetworkStructure';
import AddDevices from './pages/AddDevices';
import DeviceDetails from './pages/DeviceDetails';
import SearchDevice from './pages/SearchDevice';
import UpdateDevice from './pages/UpdateDevice';
import DeleteDevice from './pages/DeleteDevice';
import RecycledDevices from './pages/RecycledDevices';
import DeviceMap from './pages/DeviceMap';
import AddAdmin from './pages/AddAdmin';
import AuditPage from './pages/AuditPage'; // <-- ✅ Import your Audit Page

// Layout components
import Dashboard from './component/Dashboard';
import Footer from './component/Footer';

import './App.css';


// Helper function to wrap dashboard routes with Dashboard and Footer
function dashboardRoute(path, Component) {
  return <Route path={path} element={<Dashboard><Component /><Footer /></Dashboard>} />;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Dashboard routes using helper */}
        {dashboardRoute("/network-structure", NetworkStructure)}
        {dashboardRoute("/device-details", DeviceDetails)}
        {dashboardRoute("/search-device", SearchDevice)}
        {dashboardRoute("/device-map", DeviceMap)}
        {dashboardRoute("/add-admin", AddAdmin)}
        {dashboardRoute("/add-devices", AddDevices)}
        {dashboardRoute("/update-device", UpdateDevice)}
        {dashboardRoute("/delete-device", DeleteDevice)}
        {dashboardRoute("/recycled-device", RecycledDevices)}
        {dashboardRoute("/audit", AuditPage)}
      </Routes>
    </Router>
  );
}

export default App;