import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ cartCount }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        {/* LOGO */}
        <Link to="/" className="navbar-logo">
          FOODIE<span>.</span>
        </Link>

        {/* MOBILE TOGGLE */}
        <button className="navbar-toggle" onClick={() => setShowMenu(!showMenu)}>
          ☰
        </button>

        {/* NAV LINKS */}
        <nav className={`navbar-links ${showMenu ? "show" : ""}`}>
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>Menu</Link>
          <Link to="/about" className={location.pathname === "/about" ? "active" : ""}>About</Link>
          <Link to="/contact" className={location.pathname === "/contact" ? "active" : ""}>Contact</Link>
          <Link to="/faq" className={location.pathname === "/faq" ? "active" : ""}>FAQ</Link>
          
          <Link to="/cart" className="cart-link">
            Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </nav>

        {/* AUTH & ADMIN SECTION */}
        <div className="navbar-auth">
          {user ? (
            <>
              {/* Visible only for logged-in Admin */}
              {user.role === 'admin' && (
                <Link to="/admin" className="admin-btn">Admin Panel</Link>
              )}
              <div className="user-info">
                <span className="user-name">{user.name}</span>
              </div>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </>
          ) : (
            <>
              {/* Hidden Admin Login Link to access /admin/login */}
              <Link to="/admin/login" className="admin-login-link">Admin Access</Link>
              <Link to="/login" className="login-link">Login</Link>
              <Link to="/signup" className="signup-btn">Signup</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;