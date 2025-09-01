// components/Footer/index.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>CopyRight By Abdullah Wadi ©{year} </p>
      <div className="social-icons">
        <a href="https://github.com/ahmedbassam" target="_blank" rel="noreferrer" aria-label="GitHub">
          <i className="fab fa-github" />
        </a>
        <a href="https://linkedin.com/in/ahmedbassam" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <i className="fab fa-linkedin" />
        </a>
        <a href="https://twitter.com/ahmedbassam" target="_blank" rel="noreferrer" aria-label="Twitter">
          <i className="fab fa-twitter" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
