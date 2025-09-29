// src/components/Navbar.jsx
import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // toggle menu

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar navbar-expand-lg navbar-custom">
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img
            src="/Images/logo.jpg"
            alt="logo"
            style={{ width: 48, height: 48, borderRadius: 8, marginRight: 10 }}
          />
          <span>Veracity Infratech</span>
        </Link>

        {/* Toggler button */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleMenu}
        >
          <span style={{ color: "#fff", fontSize: 20 }}>☰</span>
        </button>

        {/* Collapsible menu */}
        <div
          className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <NavLink to="/about" className="nav-link" onClick={() => setIsOpen(false)}>
                Explore Veracity Infratech
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/mission" className="nav-link" onClick={() => setIsOpen(false)}>
                Our Mission
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/services" className="nav-link" onClick={() => setIsOpen(false)}>
                See What We Do
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/visual-journey" className="nav-link" onClick={() => setIsOpen(false)}>
                Visual Journey
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/blog" className="nav-link" onClick={() => setIsOpen(false)}>
                Blog & FAQ
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact" className="nav-link" onClick={() => setIsOpen(false)}>
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
