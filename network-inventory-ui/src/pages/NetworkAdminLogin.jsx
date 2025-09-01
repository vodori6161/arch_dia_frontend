import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { loginNetworkAdmin } from "../service/api";
import { useRole } from "../context/RoleContext";

const NetworkAdminLogin = () => {
  const [networkUsername, setNetworkUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { setRole } = useRole();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (networkUsername.trim() === "" || password.trim() === "") {
      setError("Please enter both network admin username and password.");
      return;
    }
    try {
      const result = await loginNetworkAdmin({ networkUsername, password });
      if (result === true) {
        setRole("networkadmin");
        navigate("/network-structure");
      } else {
        setError("Invalid network admin credentials.");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
      console.log(err.message);
    }
  };

  return (
    <div className="login-bg">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2 className="login-title">Network Admin Login</h2>
        <input
          type="text"
          placeholder="Network Admin Username"
          value={networkUsername}
          name="networkUsername"
          onChange={(e) => setNetworkUsername(e.target.value)}
          className="login-input"
        />
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
        />
        {error && <div className="login-error">{error}</div>}
        <button className="login-btn" type="submit">Login</button>
      </form>
    </div>
  );
};

export default NetworkAdminLogin;
