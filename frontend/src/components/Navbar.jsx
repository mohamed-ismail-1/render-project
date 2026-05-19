import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, theme, toggleTheme } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg glass-navbar sticky-top navbar-dark py-3">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2 fw-bold text-white fs-4" to="/">
          <i className="bi bi-shield-lock-fill text-primary-color" style={{ color: 'var(--primary-color)' }}></i>
          <span>SecureAuth</span>
        </Link>
        
        <div className="d-flex align-items-center gap-3 ms-auto">
          {/* Theme Toggler */}
          <button 
            className="theme-toggle-btn btn-sm" 
            onClick={toggleTheme} 
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            aria-label="Toggle theme"
          >
            <i className={`bi ${theme === 'light' ? 'bi-moon-fill' : 'bi-sun-fill'}`}></i>
          </button>

          {user ? (
            <div className="d-flex align-items-center gap-3">
              <span className="text-white d-none d-sm-inline opacity-75">
                Hi, <strong className="text-white">{user.username}</strong>
              </span>
              <button 
                onClick={handleLogout} 
                className="btn btn-outline-danger btn-sm rounded-pill px-3 py-2 d-flex align-items-center gap-2 border-0 bg-danger-hover"
                style={{ transition: 'all 0.3s ease' }}
              >
                <i className="bi bi-box-arrow-right"></i>
                <span className="d-none d-sm-inline">Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="d-flex gap-2">
              <Link to="/login" className="btn btn-link text-white text-decoration-none fw-medium">
                Sign In
              </Link>
              <Link to="/register" className="btn btn-outline-primary btn-sm rounded-pill px-3 py-2" style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)' }}>
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
