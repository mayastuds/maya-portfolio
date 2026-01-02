import React from "react";
import "./ProjectCard.css";

const ProjectCard = ({ project }) => {
  const { title, description, tech, githubUrl, liveUrl } = project;

  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p className="project-desc">{description}</p>

      <div className="project-tech">
        {tech.map((t, idx) => (
          <span key={idx} className="tech-badge">{t}</span>
        ))}
      </div>

      <div className="project-links">
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn live">
            Live Demo
          </a>
        )}
        <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="btn code">
          View Code
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;