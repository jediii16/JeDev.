import SectionLoader from './SectionLoader';

function ProjectsSection({ projects, projectSectionRef, projectTrackRef, projectCardRefs }) {
  return (
    <section id="projects" ref={projectSectionRef} className="projects-shell section-shell">
      <SectionLoader text="git log --oneline projects/..." />
      <div className="section-reveal">
        <h2 className="section-title">// projects</h2>
        <div ref={projectTrackRef} className="projects-track">
          {projects.map((project, index) => (
            <article
              key={project.title}
              ref={(node) => {
                projectCardRefs.current[index] = node;
              }}
              className="project-card"
              onClick={() => window.open(project.live, '_blank', 'noopener,noreferrer')}
            >
              <div className="project-preview">
                <img src={project.image} alt={project.title} className="project-image" />
              </div>
              <div className="project-info">
                <div className="project-tag">{project.category}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p className="project-details">{project.details}</p>
                <div className="project-highlight">{project.highlight}</div>
                <div className="project-stack">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.live} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>
                    live
                  </a>
                  <a href={project.github} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>
                    github
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
