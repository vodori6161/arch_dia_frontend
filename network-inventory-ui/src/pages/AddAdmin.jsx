import React, { useState } from "react";
import "./AddAdmin.css";
import { addAdmin } from "../service/api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddAdmin = () => {
  const [adminName, setAdminName] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!adminName.trim() || !adminPassword.trim()) {
      setError("Please enter both admin name and password.");
      return;
    }
    try {
      const result = await addAdmin({ adminName, adminPassword });
      if (result && result.adminId) {
        setSuccess("Admin added successfully!");
        toast.success("Admin added successfully!");
        setAdminName("");
        setAdminPassword("");
      } else {
        setError("Failed to add admin. Try again.");
        toast.error("Failed to add admin. Try again.");
      }
    } catch (err) {
      setError("Error adding admin.");
      toast.error("Error adding admin.");
    }
  };

  return (
    <div className="add-admin-bg">
      <form className="add-admin-card" onSubmit={handleSubmit}>
        <h2 className="add-admin-title">Add Admin</h2>
        <input
          type="text"
          placeholder="Admin Name"
          value={adminName}
          name="adminName"
          onChange={(e) => setAdminName(e.target.value)}
          className="add-admin-input"
        />
        <input
          type="password"
          placeholder="Password"
          name="adminPassword"
          value={adminPassword}
          onChange={(e) => setAdminPassword(e.target.value)}
          className="add-admin-input"
        />
        {error && <div className="add-admin-error">{error}</div>}
        {success && <div className="add-admin-success">{success}</div>}
        <button className="add-admin-btn" type="submit">Add Admin</button>
      </form>
    </div>
  );
};

export default AddAdmin;
