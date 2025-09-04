import React from "react";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Section */}
        <div className="footer-left">
          <div className="footer-brand">Siddiq Brothers</div>
          <div className="footer-social">
            <FaFacebookF />
            <FaInstagram />
            <FaTiktok />
          </div>
        </div>

        {/* Center Section */}
        <div className="footer-center">
          © 2025 Siddiq Brothers. All Rights Reserved.
        </div>

        {/* Right Section */}
        <div className="footer-right">
          <div className="footer-location">Rawalpindi, Pakistan</div>
          <div className="footer-number">+92-325-5270610</div>
        </div>
      </div>
    </footer>
  );
}
