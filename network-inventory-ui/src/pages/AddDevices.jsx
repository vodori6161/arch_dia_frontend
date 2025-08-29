import React, { useState } from "react";
import axios from "axios";
import "./AddDevices.css"; 
import { addDevice } from '../service/api';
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
    description: "",
    timeUp: "",
    ipAddress: "",
    status: ""
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [cidr, setCidr] = useState("");
  const [scanResults, setScanResults] = useState(null);
  const [scanLoading, setScanLoading] = useState(false);
  const [scanError, setScanError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { ipAddress } = form;
    if (!isValidIPv4(ipAddress) && !isValidIPv6(ipAddress)) {
      setError("Please enter a valid IPv4 or IPv6 address.");
      return;
    }
    try {
      await addDevice(form);
      toast.success("Device added successfully!");
      setForm({
        deviceName: "",
        description:"",
        timeUp:"",
        ipAddress: "",
        status:""
      });
    } catch (err) {
      setError("Failed to add device!");
    }
  };

  // Handler for Scan button
  const handleScan = async () => {
    setScanError("");
    setScanResults(null);
    if (!cidr) {
      setScanError("Please enter a CIDR to scan.");
      return;
    }
    setScanLoading(true);
    try {
      const response = await axios.post("http://localhost:4000/alldevices", { cidr });
      console.log(response.data);
      setScanResults(response.data);
    } catch (err) {
      setScanError((err.response && err.response.data && err.response.data.error) || err.message || "Scan failed");
    } finally {
      setScanLoading(false);
    }
  };

  return (
    <>

     {/* Scan section */}
        <div style={{ marginBottom: 20, position: 'relative', left:"34%", top:"20px" }}>
          <label>
            CIDR to Scan:{" "}
            <input
              type="text"
              value={cidr}
              onChange={e => setCidr(e.target.value)}
              placeholder="e.g. 192.168.1.0/24"
              style={{ marginRight: 8 , padding:"10px", width:"250px", border:"1px solid #ccc", borderRadius:"4px"}}
            />
          </label>
          <button type="button" onClick={handleScan} style={{ marginRight: 8, padding:"13px", width:"100px", border:"none", borderRadius:"4px", backgroundColor:"#ff4800ff", color:"#fff", cursor:"pointer" }}>
            {scanLoading ? "Scanning..." : "Scan"}
          </button>
          {scanError && <span style={{ color: 'red', marginLeft: 8 }}>{scanError}</span>}
        </div>
    <div className="add-device-bg">


       {scanResults && (
        <div className="scan-results-responsive">
          <details style={{ marginBottom: 16 }}>
            <summary style={{ cursor: 'pointer', color: '#888' }}>Show raw scanResults (debug)</summary>
            <pre style={{ background: '#f9f9f9', padding: 10, borderRadius: 4, fontSize: 12 }}>{JSON.stringify(scanResults, null, 2)}</pre>
          </details>
          {typeof scanResults === 'object' && (
            <>
              <h3 style={{ marginBottom: 16 }}>Scan Results</h3>
              <div style={{ marginBottom: 16 }}>
                <strong>Responders:</strong>
                {Array.isArray(scanResults.responders) && scanResults.responders.length > 0 ? (
                  <div className="responsive-table-wrapper">
                    <table className="responsive-table">
                      <thead>
                        <tr>
                          <th>IP</th>
                          <th>Hostname</th>
                          <th>Description</th>
                          <th>Uptime</th>
                          <th>Add</th>
                        </tr>
                      </thead>
                      <tbody>
                        {scanResults.responders.map((device, idx) => (
                          <tr key={idx}>
                            <td>{device.ip}</td>
                            <td>{device.hostname}</td>
                            <td style={{ maxWidth: 300, whiteSpace: 'pre-line', wordBreak: 'break-word' }}>{device.description}</td>
                            <td>{device.uptime}</td>
                            <td>
                              <button
                                type="button"
                                style={{ padding: '4px 10px', borderRadius: 6, background: '#43cea2', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 500 }}
                                onClick={async () => {
                                  try {
                                    await addDevice({
                                      deviceName: device.hostname || '',
                                      description: device.description || '',
                                      timeUp: device.uptime || '',
                                      ipAddress: device.ip,
                                      status: 'online'
                                    });
                                    toast.success(`Device ${device.hostname || device.ip} added!`);
                                  } catch (err) {
                                    toast.error(`Failed to add device: ${device.hostname || device.ip}`);
                                  }
                                }}
                              >
                                Add
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div style={{ color: '#888', marginTop: 8 }}>No responders found.</div>
                )}
              </div>
              <div>
                <strong>Non-Responders:</strong>
                {Array.isArray(scanResults.nonResponders) && scanResults.nonResponders.length > 0 ? (
                  <ul style={{ maxHeight: 120, overflowY: 'auto', background: '#f7f7f7', padding: 10, borderRadius: 4, minWidth: 200, marginTop: 8 }}>
                    {scanResults.nonResponders.map((ip, idx) => (
                      <li key={idx}>{ip}</li>
                    ))}
                  </ul>
                ) : (
                  <div style={{ color: '#888', marginTop: 8 }}>No non-responders found.</div>
                )}
              </div>
            </>
          )}
        </div>
      )}
      <div className="add-device-card">
        <h2 className="add-device-title">Add Network Device</h2>
  
        {/* Add Device Form */}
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
              Description
              <input
                type="text"
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                className="add-device-input"
                autoComplete="off"
              />
            </label>
          </div>
          <div className="add-device-field">
            <label>
               Time Up
               <input
                type="text"
                name="timeUp"
                value={form.timeUp}
                onChange={handleChange}
                required
                className="add-device-input"
                autoComplete="off"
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
              Status
              <input
                type="text"
                name="status"
                value={form.status}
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
    </>
  );
  
}

export default AddDevices;