import React, { useState } from "react";
import "./AddDevices.css"; 
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const isValidIPv4 = (ip) =>
  /^(\d{1,3}\.){3}\d{1,3}$/.test(ip) &&
  ip.split(".").every((octet) => Number(octet) >= 0 && Number(octet) <= 255);

const isValidIPv6 = (ip) =>
  /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/.test(ip);

function AddDevices() {
  const [form, setForm] = useState({
    deviceName: "",
    serialNumber: "",
    type: "",
    ipAddress: "",
    location: "",
    manufacturer: "", // Added
    componentName: "", // Added
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { ipAddress } = form;
    if (!isValidIPv4(ipAddress) && !isValidIPv6(ipAddress)) {
      setError("Please enter a valid IPv4 or IPv6 address.");
      return;
    }
    // TODO: Submit form data to backend
    toast.success("Device added successfully!");
    setForm({
      deviceName: "",
      serialNumber: "",
      type: "",
      ipAddress: "",
      location: "",
      manufacturer: "", // Added
      componentName: "", // Added
    });
  };

  return (
    <div className="add-device-bg">
      <div className="add-device-card">
        <h2 className="add-device-title">Add Network Device</h2>
        <form onSubmit={handleSubmit} className="add-device-form">
          <div className="add-device-field">
            <label>
              Device Name
              <input
                type="text"
                name="deviceName"
                value={form.deviceName}
                onChange={handleChange}
                required
                className="add-device-input"
                autoComplete="off"
              />
            </label>
          </div>
          <div className="add-device-field">
            <label>
              Serial Number
              <input
                type="text"
                name="serialNumber"
                value={form.serialNumber}
                onChange={handleChange}
                required
                className="add-device-input"
                autoComplete="off"
              />
            </label>
          </div>
          <div className="add-device-field">
            <label>
             Component Name
              <select
                name="componentName"
                value={form.componentName}
                onChange={handleChange}
                required
                className="add-device-input"
              >
                <option value="">Select Type</option>
                <option value="Router">Router</option>
                <option value="Switch">Switch</option>
                <option value="Firewall">Firewall</option>
                <option value="Server">Server</option>
                <option value="Other">Other</option>
              </select>
            </label>
          </div>

           <div className="add-device-field">
            <label>
              Type
              <input
                type="text"
                name="type"
                value={form.type}
                onChange={handleChange}
                required
                className="add-device-input"
                autoComplete="off"
                placeholder="Physical or Virtual"
              />
            </label>
          </div>
          <div className="add-device-field">
            <label>
              IP Address
              <input
                type="text"
                name="ipAddress"
                value={form.ipAddress}
                onChange={handleChange}
                required
                placeholder="e.g. 192.168.1.1 or 2001:0db8:85a3:0000:0000:8a2e:0370:7334"
                className="add-device-input"
                autoComplete="off"
              />
            </label>
          </div>
          <div className="add-device-field">
            <label>
              Location
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                required
                className="add-device-input"
                autoComplete="off"
              />
            </label>
          </div>
          <div className="add-device-field">
            <label>
              Manufacturer
              <input
                type="text"
                name="manufacturer"
                value={form.manufacturer}
                onChange={handleChange}
                required
                className="add-device-input"
                autoComplete="off"
              />
            </label>
          </div>
         
          {error && (
            <div className="add-device-error">{error}</div>
          )}
          {success && (
            <div className="add-device-success">
              Device added successfully!
            </div>
          )}
          <button type="submit" className="add-device-btn">
            Add Device
          </button>
        </form>
      </div>
       <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}

export default AddDevices;