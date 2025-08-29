
import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "../service/api";
import { useRole } from "../context/RoleContext";

const AdminLogin = () => {
  const [adminName, setAdminName] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { setRole } = useRole();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (adminName.trim() === "" || adminPassword.trim() === "") {
      setError("Please enter both admin name and password.");
      return;
    }
    try {
      const result = await loginAdmin({ adminName, adminPassword });
      if (result === true) {
        setRole("admin");
        navigate("/network-structure");
      } else {
        setError("Invalid admin credentials.");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
      console.log(err.message);
    }
  };

  return (
    <div className="login-bg">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2 className="login-title">Admin Login</h2>
        <input
          type="text"
          placeholder="Admin Name"
          value={adminName}
          name="AdminName"
          onChange={(e) => setAdminName(e.target.value)}
          className="login-input"
        />
        <input
          type="password"
          placeholder="Password"
          name="adminPassword"
          value={adminPassword}
          onChange={(e) => setAdminPassword(e.target.value)}
          className="login-input"
        />
        {error && <div className="login-error">{error}</div>}
        <button className="login-btn" type="submit">Login</button>
      </form>
    </div>
  );
};

export default AdminLogin;
