import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AddDevices.css"; 
import { addDevice, listofDevices, updateDevice } from '../service/api';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddDevices() {
  const [allDevices, setAllDevices] = useState([]);
  useEffect(() => {
    const fetchDevices = async () => {
      try {
        const data = await listofDevices();
        setAllDevices(data);
      } catch (err) {
        // Optionally handle error
      }
    };
    fetchDevices();
  }, []);
const isValidIPv4 = (ip) =>
  /^(\d{1,3}\.){3}\d{1,3}$/.test(ip) &&
  ip.split(".").every((octet) => Number(octet) >= 0 && Number(octet) <= 255);

const isValidIPv6 = (ip) =>
  /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/.test(ip);

  const [form, setForm] = useState({
    deviceName: "",
    description: "",
    timeUp: "",
    ipAddress: "",
    status: "",
    location:""
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [cidr, setCidr] = useState("192.168.1.0/24");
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
    // Check for duplicate IP in allDevices
    if (allDevices.some(device => device.ipAddress === ipAddress)) {
      setError(`Device with IP ${ipAddress} already exists.`);
      return;
    }
    try {
      await addDevice(form);
      toast.success("Device added successfully!");
      setForm({
        deviceName: "",
        description: "",
        timeUp: "",
        ipAddress: "",
        status: "",
        location: ""
      });
    } catch (err) {
      // If backend returns duplicate error, show it
      if (err.response && err.response.data && typeof err.response.data === 'string' && err.response.data.includes('already exists')) {
        setError(err.response.data);
      } else {
        setError("Failed to add device!");
      }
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
      setScanResults(response.data);

      // After scan, update status of responding devices
      if (
        response.data &&
        Array.isArray(response.data.responders)
      ) {
        const respondersSet = new Set(response.data.responders.map(d => d.ip));

        for (const device of allDevices) {
          if (respondersSet.has(device.ipAddress) && device.status.toLowerCase() !== 'online') {
            try {
              await updateDevice(device.ipAddress, { ...device, status: 'Online' });
              // toast.success(`${device.deviceName} (${device.ipAddress}) is now Online!`);
              toast.success(`${device.deviceName} (${device.ipAddress}) is now Online!`, {
                position: "bottom-right",
                autoClose: 5000,
                style: {
                  backgroundColor: "#52c41a", // Green
                  color: "#fff",
                  fontWeight: "bold"
                }
              });

            } catch (err) {
              // Optionally handle error
              console.error(`Failed to update ${device.ipAddress}:`, err);
            }
          }
        }
      }

      // After scan, update status of non-responding devices
      if (response.data && Array.isArray(response.data.responders) && Array.isArray(response.data.nonResponders)) {
        const respondersSet = new Set(response.data.responders.map(d => d.ip));
        // For each device in allDevices, if not in responders, set status offline
        for (const device of allDevices) {
          if (!respondersSet.has(device.ipAddress) && device.status.toLowerCase() !== 'offline' && device.status.toLowerCase() !== 'under maintenance') {
            try {
              await updateDevice(device.ipAddress, { ...device, status: 'Offline' });
              // toast.success(`${device.deviceName} (${device.ipAddress}) is now Offline!`);
              toast.error(`${device.deviceName} (${device.ipAddress}) is now Offline!`, {
                position: "bottom-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                style: {
                  backgroundColor: "#ff4d4f", // Bright red
                  color: "#fff",              // White text
                  fontWeight: "bold"
                }
              });

            } catch (err) {
              // Optionally handle error
            }
          }
        }
      }
    } catch (err) {
      setScanError((err.response && err.response.data && err.response.data.error) || err.message || "Scan failed");
    } finally {
      setScanLoading(false);
    }
  };

  return (
    <>

     {/* Scan section */}
        <div style={{
          margin: '32px auto 28px auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f8fafc',
          border: '1.5px solid #e3e8ee',
          borderRadius: 12,
          boxShadow: '0 2px 12px 0 rgba(25, 118, 210, 0.07)',
          padding: '22px 32px',
          maxWidth: 520,
          gap: 18
        }}>
          <label style={{ fontWeight: 500, color: '#1976d2', fontSize: 17, marginRight: 16 }}>
            CIDR Scan:
          </label>
          <input
            type="text"
            value={cidr}
            onChange={e => setCidr(e.target.value)}
            placeholder="e.g. 192.168.1.0/24"
            style={{
              marginRight: 16,
              padding: '11px 16px',
              width: 220,
              border: '1.5px solid #b0bec5',
              borderRadius: 7,
              fontSize: 15,
              background: '#fff',
              color: '#222',
              outline: 'none',
              transition: 'border 0.2s',
            }}
          />
          <button
            type="button"
            onClick={handleScan}
            style={{
              padding: '11px 0',
              width: 110,
              border: 'none',
              borderRadius: 7,
              backgroundColor: scanLoading ? '#b0bec5' : '#1976d2',
              color: '#fff',
              fontWeight: 600,
              fontSize: 15,
              cursor: scanLoading ? 'not-allowed' : 'pointer',
              boxShadow: '0 1px 4px rgba(25,118,210,0.10)',
              transition: 'background 0.18s, transform 0.18s',
              letterSpacing: 0.5,
            }}
            disabled={scanLoading}
          >
            {scanLoading ? 'Scanning...' : 'Scan'}
          </button>
          {scanError && (
            <span style={{ color: '#d32f2f', marginLeft: 18, fontWeight: 500, fontSize: 15 }}>{scanError}</span>
          )}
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
                          <th>Location</th>
                          <th>Add</th>
                        </tr>
                      </thead>
                      <tbody>
                        {scanResults.responders.map((device, idx) => {
                          // Track location input for each device
                          if (!device._locationInput && typeof device.location !== 'undefined') {
                            device._locationInput = device.location;
                          }
                          return (
                            <tr key={idx}>
                              <td>{device.ip}</td>
                              <td>{device.hostname}</td>
                              <td style={{ maxWidth: 300, whiteSpace: 'pre-line', wordBreak: 'break-word' }}>{device.description}</td>
                              <td>{device.uptime}</td>
                              <td>
                                <input
                                  type="text"
                                  value={device.location}
                                  placeholder="Enter location"
                                  style={{ width: 120, padding: '4px 8px', borderRadius: 5, border: '1px solid #b0bec5', fontSize: 14 }}
                                  onChange={e => {
                                    // Update the location input for this device
                                    device._locationInput = e.target.value;
                                    // Force re-render
                                    setScanResults({ ...scanResults });
                                  }}
                                />
                              </td>
                              <td>
                                <button
                                  type="button"
                                  style={{ padding: '4px 10px', borderRadius: 6, background: '#43cea2', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 500 }}
                                  onClick={async () => {
                                    // Check for duplicate before adding
                                    if (allDevices.some(d => d.ipAddress === device.ip)) {
                                      toast.info(`Device with IP ${device.ip} already exists.`);
                                      return;
                                    }
                                    try {
                                      await addDevice({
                                        deviceName: device.hostname || '',
                                        description: device.description || '',
                                        timeUp: device.uptime || '',
                                        ipAddress: device.ip,
                                        status: 'online',
                                        location: typeof device._locationInput !== 'undefined' ? device._locationInput : (device.location || '')
                                      });
                                      toast.success(`Device ${device.hostname || device.ip} added!`);
                                    } catch (err) {
                                      if (err.response && err.response.data && typeof err.response.data === 'string' && err.response.data.includes('already exists')) {
                                        toast.info(err.response.data);
                                      } else {
                                        toast.error(`Failed to add device: ${device.hostname || device.ip}`);
                                      }
                                    }
                                  }}
                                >
                                  Add
                                </button>
                              </td>
                            </tr>
                          );
                        })}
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
                Up Time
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
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                required
                className="add-device-input">
                <option value="">-- Select Status --</option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
                <option value="Under Maintenance">Under Maintenance</option>
              </select>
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