import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className='footer'>
      <div className="footer-container">
        <p>© 2026 MayaStuds. All rights reserved.</p>
        <div className="footer-links">
          <a href="https://github.com/mayastuds" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/maya-studs/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:mayastuds@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
