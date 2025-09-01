import React, { useEffect, useState } from 'react';
import './Skills.css';

const skillsData = [
  { name: 'HTML', level: 95 },
  { name: 'CSS', level: 90 },
  { name: 'JavaScript', level: 85 },
  { name: 'React', level: 80 },
];

const Skills = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
   var offsetTop = document.getElementById('skills').offsetTop;
    // console.log("offset is : " + offsetTop);
    window.onscroll = ()=>{
      if (window.scrollY >= offsetTop) {
        setVisible(true)
        console.log("your scrool to : " + window.scrollY + "and offset is : " + offsetTop);
      }
    }
  }, []);

  return (
    <section id="skills" className={`skills-section`}>
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className="skills-grid">
          <div className="skills-bars">
            {skillsData.map((skill, i) => (
              <div key={i} className="skill">
                <div className="skill-label">
                  <span>{skill.name}</span>
                  <span>{visible ? `${skill.level}%` : '0%'}</span>
                </div>
                <div className="skill-bar-bg">
                  <div
                    className="skill-bar-fill"
                    style={{
                      width: visible ? `${skill.level}%` : '0%',
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <div className="skills-info">
            <p>
            I have a strong background in front-end development with a particular focus on performance and visual experience. I always strive to provide smooth, responsive interfaces, full of fine detail.
            </p>
            <a href="mailto:ahmed@example.com?subject=Portfolio Contact" className="contact-btn">
              تواصل معي ✉️
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
