import SectionLoader from './SectionLoader';

function SkillsSection({ skillGroups }) {
  return (
    <section id="skills" className="section-shell content-shell">
      <SectionLoader text="scanning /usr/local/skills/..." />
      <div className="section-reveal">
        <h2 className="section-title">// skills</h2>
        <div className="skills-grid">
          {skillGroups.map(([group, items]) => (
            <article key={group} className="skill-card">
              <h3>{group}/</h3>
              <div className="skill-list">
                {items.map(([label, Icon, tone], index) => (
                  <div key={label} className="skill-row">
                    <span className="tree-prefix">{index === items.length - 1 ? '`--' : '|--'}</span>
                    <Icon className={`tone-${tone}`} />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
