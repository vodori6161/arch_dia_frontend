import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { loginUser, loginAdmin, loginNetworkAdmin } from "../service/api";
import { useRole } from "../context/RoleContext";
import { FaUser, FaLock, FaUserShield } from "react-icons/fa";
import { FaExclamationCircle } from "react-icons/fa";

const Login = () => {
  const [role, setRoleState] = useState("user");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [credentialError, setCredentialError] = useState("");
  const navigate = useNavigate();
  const { setRole } = useRole();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setUsernameError("");
    setPasswordError("");
    setCredentialError("");
    if (!username.trim() && !password.trim()) {
      setUsernameError("Please enter the username.");
      setPasswordError("Please enter the password.");
      return;
    }
    if (!username.trim()) {
      setUsernameError("Please enter the username.");
      return;
    }
    if (!password.trim()) {
      setPasswordError("Please enter the password.");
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
        setCredentialError("Invalid credentials.");
      }
    } catch (err) {
      setCredentialError("Login failed. Please try again.");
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
        {usernameError && (
          <div className="login-error animated-error" style={{marginTop: '-10px', marginBottom: '10px'}}>
            <FaExclamationCircle style={{color:'#d93025', marginRight:6, fontSize:'1.1em', verticalAlign:'middle'}} />
            {usernameError}
          </div>
        )}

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
        {passwordError && (
          <div className="login-error animated-error" style={{marginTop: '-10px', marginBottom: '10px'}}>
            <FaExclamationCircle style={{color:'#d93025', marginRight:6, fontSize:'1.1em', verticalAlign:'middle'}} />
            {passwordError}
          </div>
        )}

        {credentialError && (
          <div className="login-error animated-error" style={{marginTop: '-10px', marginBottom: '10px'}}>
            <FaExclamationCircle style={{color:'#d93025', marginRight:6, fontSize:'1.1em', verticalAlign:'middle'}} />
            {credentialError}
          </div>
        )}

        <button className="login-btn" type="submit">Sign in</button>
      </form>
    </div>
  );
};

export default Login;
