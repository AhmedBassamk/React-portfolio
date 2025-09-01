// components/Projects/index.jsx
import React from 'react';
import './Projects.css';
import projects from '../../mock/projects';


const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">My Projects</h2>
      <div className="projects-grid">
        {projects.map(({ id, name, image, description, tech }) => (
          <div key={id} className="project-card">
            <img src={image} alt={name} />
            <h3>{name}</h3>
            <p>{description}</p>
            <small>{tech}</small>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
