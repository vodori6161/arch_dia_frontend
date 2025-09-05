// AuditPage.jsx
import React, { useEffect, useState } from "react";
import { getLogDevices } from "../service/api"; // adjust path
import "./AuditPage.css";

const AuditPage = () => {
  const [deleteLogs, setDeleteLogs] = useState([]);
  const [updateLogs, setUpdateLogs] = useState([]);
  const [addLogs, setAddLogs] = useState([]);

  useEffect(() => {
    getLogDevices().then((data) => {
      setDeleteLogs(data.filter((log) => log.actionType === "DELETE_DEVICE"));
      setUpdateLogs(data.filter((log) => log.actionType === "UPDATE_DEVICE"));
      setAddLogs(data.filter((log) => log.actionType === "ADD_DEVICE"));
    });
  }, []);

  const renderTable = (title, logs, color) => (
    <div className="log-section">
      <h2 style={{ color }}>{title}</h2>
      <table>
        <thead>
          <tr>
            <th>User Name</th>
            <th>Role</th>
            <th>Description</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log._id}>
              <td>{log.userName}</td>
              <td>{log.role}</td>
              <td>{log.description}</td>
              <td>{new Date(log.timestamp).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="audit-container">
      <h1>📜 Device Activity Audit</h1>
      {renderTable("Deleted Devices", deleteLogs, "red")}
      {renderTable("Updated Devices", updateLogs, "orange")}
      {renderTable("Added Devices", addLogs, "green")}
    </div>
  );
};

export default AuditPage;