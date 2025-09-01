import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className={`about-section`}>
      <div className="container">
        <div className="about-grid">
          <div className="about-image">
            <img src="/img/funny-python-coding-wallpaper-3840x2400_9.jpg" alt="Ahmed Avatar" />
          </div>
          <div className="about-text">
            <h2>About Me</h2>
            <p>
              I’m Abdullah Wadi, a passionate Front-End Developer who loves crafting interactive, elegant, and user-friendly websites.
              I constantly strive to deliver exceptional user experiences by writing clean, responsive, and high-performance code.
              I have strong experience in HTML, CSS, JavaScript, and React, along with a solid understanding of UI/UX principles.
              I stay up-to-date with the latest web technologies and continuously work on improving my skills to provide creative and practical solutions for every project I take on.
            </p>
            <a href="/assets/Ahmed-Resume.pdf" download className="download-btn">
              تحميل السيرة الذاتية 📄
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
