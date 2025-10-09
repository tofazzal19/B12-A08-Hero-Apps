

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png'; 

const Header = () => {
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === path ? 'active' : '';
    }
    return location.pathname.startsWith(path) ? 'active' : '';
  };

  return (
    <header className="header">
      <div className="container">
        <div className="nav-wrapper">
          <Link to="/" className="logo-container">
            <img src={logo} alt="HERO.IO Logo" className="logo-image" />
            <span className="logo-text">HERO.IO</span>
          </Link>
          
          <nav className="nav">
            <Link to="/" className={`nav-link ${isActive('/')}`}>
              Home
            </Link>
            <Link to="/apps" className={`nav-link ${isActive('/apps')}`}>
              Apps
            </Link>
            <Link to="/installation" className={`nav-link ${isActive('/installation')}`}>
              Installation
            </Link>
          </nav>

          <a 
            href="https://github.com/tofazzal19/B12-A08-Hero-Apps" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="contribute-btn"
          >
            Contribute
          </a>
        </div>
      </div>
    </header>
  );
};


export default Header;
