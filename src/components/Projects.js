import React from 'react';
import "../styles/Projects.css";
import FadeInSection from "./FadeInSection";

const projects = [
  {
    title: "Secret Santa Globe",
    description: "A pixel-art Secret Santa experience where organizers create groups, invite participants, and reveal assignments through an animated snow globe.",
    languages: ["React", "Firebase", "Firestore", "CSS"],
    url: "https://secretsanta-1063c.web.app"
  },
  {
    title: "Weather App",
    description: "A simple weather application using the Openweather API",
    languages: ["Javascript", "CSS", "HTML"]
  },
  {
    title: "Fleet Management App",
    description: "Fleet Management, allowing users to create vehicles and fleets.",
    languages: ["Dart", "BLoC", "SQL", "C#", "REST API"]
  }
];

const Projects = () => {
  return (<div id='projects'>
    <FadeInSection>
    <div className='section-header'>
    <p className="section-kicker">03 — Selected work</p>
    <h1 className="about-heading">things i've built<span>.</span></h1>
    </div>
    <div className="projects-container">
        
      {projects.map((project, index) => (
        React.createElement(project.url ? 'a' : 'div', {
          key: index,
          className: `project-tile${project.url ? ' project-link' : ''}`,
          href: project.url,
          target: project.url ? '_blank' : undefined,
          rel: project.url ? 'noopener noreferrer' : undefined,
          'aria-label': project.url ? `Open ${project.title} live app` : undefined
        }, <>
          <div className="project-number">0{index + 1}</div>
          <div className="project-arrow">↗</div>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-description">{project.description}</p>
          <div className="project-languages">
            {project.languages.map((language, langIndex) => (
              <span key={langIndex} className="project-language">{language}</span>
            ))}
          </div>
          {project.url && <span className="project-visit">Visit site <span aria-hidden="true">↗</span></span>}
        </>)
      ))}
    </div>
    </FadeInSection>
    </div>
  );
};

export default Projects;
