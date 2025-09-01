import React, { useState, useEffect } from 'react';
import './Navbar.css';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'customers', label: 'Customers' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({ toggleTheme, currentTheme }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // وين انا واصل بالسكرول
      const scrollTop = window.scrollY;
      // طول الدكيومنت كله
      const docHeight = document.body.scrollHeight - window.innerHeight;
      // كم وصل بالمية
      const scrolled = (scrollTop / docHeight) * 100;
      // اعطي القيمة للستيت
      setScrollPercent(scrolled);

      let current = 'home';
      for (let section of sections) {
        const elem = document.getElementById(section.id);
        if (elem) {
          const offsetTop = elem.offsetTop;
          if (scrollTop >= offsetTop - 100) {
            current = section.id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollPercent}%` }}
      />

      <nav className={`navbar ${currentTheme}`}>
        <div className="navbar-container">
          <div className="logo">
            <a href="#header">AhmedBassam</a>
          </div>
          <ul className="nav-links">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={activeSection === id ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
                    console.log(document.getElementById(id));

                  }}
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <button
                className="theme-toggle-btn"
                onClick={toggleTheme}
                aria-label="Toggle light/dark theme"
              >
                {currentTheme === 'light' ? '🌙' : '☀️'}
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
