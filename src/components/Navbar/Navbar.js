import React from 'react';
import './Navbar.css';
import logo from '../../assets/Girlhype-Logo.png'; 
console.log("Navbar rendered");

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* Left: Logo + Brand Name */}
      <div className="navbar-left">
        <img src={logo} alt="Girl Hype Logo" className="logo" />
        <span className="brand-name">Girl Hype</span>
      </div>

      {/* Center: Search Bar */}
      <div className="navbar-center">
        <input type="text" placeholder="Search Girl Hype..." />
        <span className="material-icons search-icon">search</span>
      </div>

      {/* Right: Icons */}
      <div className="navbar-right">
        <span className="material-icons icon">home</span>
        <span className="material-icons icon">group</span>
        <span className="material-icons icon">event</span>
        <span className="material-icons icon">notifications</span>
        <img
          src="https://i.pravatar.cc/32?img=3"
          alt="avatar"
          className="avatar"
        />
      </div>
    </nav>
  );
}
