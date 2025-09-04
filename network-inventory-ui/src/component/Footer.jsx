import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <p>Made By Capstone Team 7 © {new Date().getFullYear()} Network Inventory</p>
    </footer>
  );
}

export default Footer;
