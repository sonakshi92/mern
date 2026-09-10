import React from 'react';

const Footer = () => {
  return (
    <footer className="footer py-6 px-4 sm:px-6 lg:px-8 text-center">
      <div className="footer-container">
        <div className="footer-content">
          <p>&copy; 2024 Password Generator. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
