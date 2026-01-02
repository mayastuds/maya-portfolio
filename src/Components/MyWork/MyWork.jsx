import React from "react";
import "./MyWork.css";
import Projects_Data from "../../assets/projects_data";
import ProjectCard from "./ProjectCard";
import theme_pattern from "../../assets/theme_pattern.svg";

const MyWork = () => {
  return (
    <div id="work" className="mywork">
      <div className="mywork-title">
        <h1>My Labs & 3rd Year Memoire</h1>
        <img src={theme_pattern} alt="pattern" />
        <p>A showcase of my Property Management System (PMS) graduation project and my technical labs.</p>
      </div>

      <div className="mywork-container">
        {Projects_Data.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </div>
  );
};

export default MyWork;