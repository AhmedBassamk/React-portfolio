import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const fullText = "Abdullah Wadi . Web Developer";
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText(text + fullText.charAt(index));
        setIndex(index + 1);
        console.log(text + " " + index);
        
      }, 120);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  // 3D Effect mouse move handler
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // mouse x relative to card
    const y = e.clientY - rect.top;  // mouse y relative to card
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 10; // max 10 deg rotation
    const rotateY = ((x - centerX) / centerX) * 10;
    card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  };

  return (
    <header id='home' className="header-section">
      <div className="header-content">
        <div className="left-side">
          <h1 className="typewriter-text">{text}</h1>
          <p className="intro-text">Welcome In My Portfolio</p>
        </div>
        <div
          className="right-side"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <img
            src="/img/myImg.jpg"
            alt="Avatar"
            className="avatar-img"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
