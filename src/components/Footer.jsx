// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row gy-3">
          <div className="col-md-4">
            <h5 style={{color:'#f6c84c'}}>Veracity Infratech LLP</h5>
            <p>Designing & delivering tensile fabric and polycarbonate structures across India — from concept to installation.</p>
            <p><strong>Address:</strong><br/>402 B Wing, Sai Sankalp CHS, 7 Bungalow, Versova, Andheri (W), Mumbai 400061</p>
          </div>

          <div className="col-md-3">
            <h6 style={{color:'#f6c84c'}}>Quick Links</h6>
            <ul className="list-unstyled">
              <li><Link to="/about" style={{color:'#fff'}}>About</Link></li>
              <li><Link to="/services" style={{color:'#fff'}}>Products & Solutions</Link></li>
              <li><Link to="/visual-journey" style={{color:'#fff'}}>Visual Journey</Link></li>
              <li><Link to="/blog" style={{color:'#fff'}}>Blog & FAQ</Link></li>
            </ul>
          </div>

          <div className="col-md-5">
            <h6 style={{color:'#f6c84c'}}>Contact</h6>
            <p>Email: <a href="mailto:veracitytensile@gmail.com" style={{color:'#f6c84c'}}>veracitytensile@gmail.com</a></p>
            <p>Phone: +91-9372005599</p>
            <div style={{marginTop:6}}>
              <a href="/ProductsCatalogue/awning-catalogue.pdf" className="btn btn-gold btn-sm me-2">Sample Catalogue</a>
              <Link to="/contact" className="btn btn-outline-navy btn-sm">Contact Page</Link>
            </div>
          </div>
        </div>

        <div className="text-center mt-4 small">© {new Date().getFullYear()} Veracity Infratech LLP — All Rights Reserved</div>
      </div>
    </footer>
  )
}
