import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { loginUser, loginAdmin, loginNetworkAdmin } from "../service/api";
import { useRole } from "../context/RoleContext";
import { FaUser, FaLock, FaUserShield } from "react-icons/fa";

const Login = () => {
  const [role, setRoleState] = useState("user");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { setRole } = useRole();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!username.trim() && !password.trim()) {
      setError("Please enter both username and password.");
      return;
    }
    if (!username.trim()) {
      setError("Please enter the username.");
      return;
    }
    if (!password.trim()) {
      setError("Please enter the password.");
      return;
    }
    try {
      let result = false;
      if (role === "user") {
        result = await loginUser({ userName: username, userPassword: password });
        if (result === true) setRole("user");
      } else if (role === "admin") {
        result = await loginAdmin({ adminName: username, adminPassword: password });
        if (result === true) setRole("admin");
      } else if (role === "networkadmin") {
        result = await loginNetworkAdmin({ networkUsername: username, password });
        if (result === true) setRole("networkadmin");
      }
      if (result === true) {
        navigate("/network-structure");
      } else {
        setError("Invalid credentials.");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
    }
  };

  return (
    <div className="login-bg">
      <form className="login-card" onSubmit={handleSubmit}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3064/3064197.png"
          alt="Network Logo"
          className="login-logo"
        />
        <h2 className="login-title">Sign in</h2>

        <div className="login-role-select">
          <label htmlFor="role"><FaUserShield /> Role:</label>
          <select
            id="role"
            value={role}
            onChange={e => setRoleState(e.target.value)}
            className="login-input"
          >
            <option value="networkadmin">Network Admin</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
        </div>

        <div className="input-group">
          <FaUser className="input-icon" />
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            className="login-input"
          />
        </div>

        <div className="input-group">
          <FaLock className="input-icon" />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="login-input"
          />
        </div>

        {error && <div className="login-error">{error}</div>}

        <button className="login-btn" type="submit">Sign in</button>
      </form>
    </div>
  );
};

export default Login;
