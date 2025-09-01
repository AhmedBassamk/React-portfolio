import React from 'react';
import './Education.css';
import timelineData from '../../mock/educations'


const Education = () => {
  return (
    <section id="education" className={`education-section`}>
      <h2 className="section-title">Education & Experience</h2>
      <div className="timeline">
        {timelineData.map((item, i) => (
          <div key={i} className="timeline-card">
            <div className="timeline-icon">{item.icon}</div>
            <div className="timeline-body">
              <span className="timeline-date">{item.date}</span>
              <h3>{item.title}</h3>
              <h4>{item.institution}</h4>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
