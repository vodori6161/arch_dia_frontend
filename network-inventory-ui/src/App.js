import AdminLogin from './pages/AdminLogin';
import UserLogin from './pages/UserLogin';
import NetworkAdminLogin from './pages/NetworkAdminLogin';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import NetworkStructure from './pages/NetworkStructure';
import AddDevices from './pages/AddDevices';
import DeviceDetails from './pages/DeviceDetails';
import Home from './pages/Home';
import './App.css';
import SearchDevice from './pages/SearchDevice';
import UpdateDevice from './pages/UpdateDevice';
import Footer from './component/Footer';
import DeleteDevice from './pages/DeleteDevice';
import RecycledDevices from './pages/RecycledDevices';
import Dashboard from './component/Dashboard';
import AddAdmin from './pages/AddAdmin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
  <Route path="/login/admin" element={<AdminLogin />} />
  <Route path="/login/user" element={<UserLogin />} />
  <Route path="/login/networkadmin" element={<NetworkAdminLogin />} />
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
      </Routes>
    </Router>
  );
}

export default App;
