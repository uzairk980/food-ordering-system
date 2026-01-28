import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-upper">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link to="/" className="footer-logo">
                FOODIE<span className="dot">.</span>
              </Link>
              <p className="footer-desc">
                The best food delivery in town. Fresh, fast, and delicious.
              </p>
              <div className="social-links">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon">FB</a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon">IG</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">TW</a>
              </div>
            </div>

            <div className="footer-links">
              <h4>Links</h4>
              <ul>
                <li><Link to="/" className="footer-link">Home</Link></li>
                <li><Link to="/about" className="footer-link">About</Link></li>
                <li><Link to="/cart" className="footer-link">Cart</Link></li>
              </ul>
            </div>

            <div className="footer-contact">
              <h4>Contact</h4>
              <p>Email: <strong>hello@foodie.com</strong></p>
              <p>Phone: <strong>+92 300 1234567</strong></p>
              <p>Address: <strong>5 Star Food Street, Karachi</strong></p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-lower">
        <div className="footer-container footer-bottom-bar">
          <p>&copy; {new Date().getFullYear()} FOODIE. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;