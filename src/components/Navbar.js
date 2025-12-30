import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";

export default function Navbar() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <nav className="navbar">
      <div className="header">
        <img src="/profile.jpg" alt="Profile" className="profile-img" />
        <h2 className="name">Amarnath M</h2>
        
      </div>

      <div className="menu">
          <Link to="/about">
            <button className="navbar-btn">Objective</button>
          </Link>
          <Link to="/skills">
            <button className="navbar-btn">Skills</button>
          </Link>
          <Link to="/projects">
            <button className="navbar-btn">Projects</button>
          </Link>
          <Link to="/contact">
            <button className="navbar-btn">Education Qualification</button>
          </Link>
          <Link to="/certificates">
            <button className="navbar-btn">Completed Certificates</button>
          </Link>
          <Link to="/contact-me">
            <button className="navbar-btn">Contact Me</button>
          </Link>
      </div>

      
    </nav>
  );
}
