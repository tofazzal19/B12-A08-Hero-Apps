// src/components/Footer.jsx

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>HERO.IO</h3>
            <p>Building productive apps for a smarter tomorrow</p>
          </div>
          
          <div className="social-links">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="LinkedIn">💼</a>
            <a href="#" aria-label="GitHub">🐱</a>
          </div>
          
          <div className="footer-bottom">
            <p>Copyright © 2025 - All rights reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;