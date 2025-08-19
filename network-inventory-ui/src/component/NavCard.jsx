// components/NavCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import './NavCard.css';

function NavCard({ icon, label, to, className }) {
  return (
    <Link to={to} className={`nav-card ${className}`}>
      <div className="nav-icon">{icon}</div>
      <div className="nav-label">{label}</div>
    </Link>
  );
}

export default NavCard;
