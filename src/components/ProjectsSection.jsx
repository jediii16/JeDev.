import SectionLoader from './SectionLoader';

function ProjectsSection({
  projects,
  projectSectionRef,
  projectTrackRef,
  projectCardRefs,
  projectWasDraggedRef,
}) {
  return (
    <section
      id="projects"
      ref={projectSectionRef}
      className="projects-shell section-shell mx-auto w-[min(100%-1.2rem,1180px)] px-0 py-20 md:py-[100px] lg:w-[min(100%-2rem,1180px)]"
    >
      <SectionLoader text="git log --oneline projects/..." />
      <div className="section-reveal will-change-[transform,opacity]">
        <h2 className="section-title mb-1 font-['Space_Mono'] text-[24px]">// projects</h2>
        <div className="projects-dragger -mt-2 cursor-default lg:cursor-[grab] active:lg:cursor-[grabbing]">
          <div ref={projectTrackRef} className="projects-track grid w-full gap-5 pr-0 lg:flex lg:w-max lg:gap-5 xl:gap-6 lg:pr-4 xl:pr-6">
            {projects.map((project, index) => (
              <article
                key={project.title}
                ref={(node) => {
                  projectCardRefs.current[index] = node;
                }}
                className="project-card group grid min-h-0 w-full cursor-default overflow-hidden rounded-2xl border border-[var(--cloud-soft)] bg-[var(--cloud-white)] shadow-[0_4px_16px_rgba(42,53,80,0.04)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-2 hover:scale-[1.01] hover:border-[rgba(107,140,206,0.42)] hover:shadow-[0_24px_56px_rgba(42,53,80,0.12)] lg:min-h-[440px] lg:w-[min(760px,calc(100vw-4rem))] lg:cursor-[grab] lg:grid-cols-2 xl:min-h-[500px] xl:w-[min(840px,calc(100vw-5rem))] 2xl:min-h-[660px] 2xl:w-[min(1080px,calc(100vw-7rem))] active:lg:cursor-[grabbing]"
              >
                <div className="project-preview min-h-[240px] overflow-hidden bg-[var(--bg-deep)] sm:min-h-[320px] lg:min-h-[440px] xl:min-h-[500px] 2xl:min-h-[660px]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image block h-full w-full object-cover transition-[transform,filter] duration-[550ms] group-hover:scale-[1.04] group-hover:saturate-[1.06]"
                    draggable="false"
                  />
                </div>
                <div className="project-info flex flex-col justify-center px-5 py-6 sm:px-6 sm:py-8 lg:px-6 lg:py-7 xl:px-7 xl:py-8 2xl:px-10 2xl:py-11">
                  <div className="project-tag mb-2 font-['Space_Mono'] text-[10px] uppercase tracking-[2px] text-[var(--accent)]">
                    {project.category}
                  </div>
                  <h3 className="mb-3 font-['Space_Mono'] text-[20px] xl:text-[22px]">{project.title}</h3>
                  <p className="m-0 text-[14px] leading-[1.8] text-[var(--ink-light)] xl:leading-[1.9]">{project.description}</p>
                  <p className="project-details mt-4 m-0 text-[14px] leading-[1.8] text-[var(--ink-light)] xl:leading-[1.9]">
                    {project.details}
                  </p>
                  <div className="project-highlight mt-4 rounded-lg border border-[var(--cloud-mid)] bg-[rgba(107,140,206,0.08)] px-4 py-3 text-[12px] leading-[1.75] text-[var(--ink)] xl:mt-[18px] xl:py-[14px] xl:leading-[1.8]">
                    {project.highlight}
                  </div>
                  <div className="project-stack mt-4 flex flex-wrap gap-1.5 xl:mt-5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="select-none rounded-md border border-[var(--cloud-mid)] bg-[var(--bg)] px-[14px] py-1.5 font-['Space_Mono'] text-[11px] text-[var(--ink-light)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="project-links mt-4 flex flex-col gap-3 sm:flex-row xl:mt-5">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(event) => {
                        if (projectWasDraggedRef.current) {
                          event.preventDefault();
                          return;
                        }
                      }}
                      className="select-none rounded-md bg-[var(--ink)] px-4 py-2 text-center font-['Space_Mono'] text-[12px] text-white transition-[transform,background-color,color] duration-300 hover:-translate-y-0.5"
                    >
                      live
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(event) => {
                        if (projectWasDraggedRef.current) {
                          event.preventDefault();
                        }
                      }}
                      className="select-none rounded-md border border-[var(--cloud-mid)] bg-transparent px-4 py-2 text-center font-['Space_Mono'] text-[12px] text-[var(--ink)] transition-[transform,background-color,color] duration-300 hover:-translate-y-0.5"
                    >
                      github
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
