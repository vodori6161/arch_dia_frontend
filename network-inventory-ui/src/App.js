// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Public pages
import Home from './pages/Home';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import UserLogin from './pages/UserLogin';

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

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login/admin" element={<AdminLogin />} />
        <Route path="/login/user" element={<UserLogin />} />

        {/* Dashboard routes */}
        <Route
          path="/network-structure"
          element={
            <Dashboard>
              <NetworkStructure />
              <Footer />
            </Dashboard>
          }
        />
        <Route
          path="/device-details"
          element={
            <Dashboard>
              <DeviceDetails />
              <Footer />
            </Dashboard>
          }
        />
        <Route
          path="/search-device"
          element={
            <Dashboard>
              <SearchDevice />
              <Footer />
            </Dashboard>
          }
        />
        <Route
          path="/device-map"
          element={
            <Dashboard>
              <DeviceMap />
              <Footer />
            </Dashboard>
          }
        />

        {/* Admin-only routes */}
        <Route
          path="/add-admin"
          element={
            <Dashboard>
              <AddAdmin />
              <Footer />
            </Dashboard>
          }
        />
        <Route
          path="/add-devices"
          element={
            <Dashboard>
              <AddDevices />
              <Footer />
            </Dashboard>
          }
        />
        <Route
          path="/update-device"
          element={
            <Dashboard>
              <UpdateDevice />
              <Footer />
            </Dashboard>
          }
        />
        <Route
          path="/delete-device"
          element={
            <Dashboard>
              <DeleteDevice />
              <Footer />
            </Dashboard>
          }
        />
        <Route
          path="/recycled-device"
          element={
            <Dashboard>
              <RecycledDevices />
              <Footer />
            </Dashboard>
          }
        />
        {/* ✅ New Audit Page route */}
        <Route
          path="/audit"
          element={
            <Dashboard>
              <AuditPage />
              <Footer />
            </Dashboard>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;