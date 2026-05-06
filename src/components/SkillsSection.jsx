import SectionLoader from './SectionLoader';

const toneMap = {
  sky: 'text-[#31a6ff]',
  sun: 'text-[#f7c942]',
  orange: 'text-[#ff7b3f]',
  blue: 'text-[#3b82f6]',
  cyan: 'text-[#22cce5]',
  violet: 'text-[#9365ff]',
  green: 'text-[#3eaa59]',
  indigo: 'text-[#6366f1]',
  pink: 'text-[#ec4899]',
  slate: 'text-[#1e293b]',
};

function SkillsSection({ skillGroups }) {
  return (
    <section
      id="skills"
      className="section-shell content-shell mx-auto w-[min(100%-1.2rem,1180px)] px-0 py-20 md:py-[100px] lg:w-[min(100%-2rem,1180px)]"
    >
      <SectionLoader text="scanning /usr/local/skills/..." />
      <div className="section-reveal will-change-[transform,opacity]">
        <h2 className="section-title mb-6 font-['Space_Mono'] text-[24px]">// skills</h2>
        <div className="skills-grid grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
          {skillGroups.map(([group, items]) => (
            <article
              key={group}
              className="skill-card rounded-[14px] border border-[var(--cloud-soft)] bg-[var(--cloud-white)] px-6 py-7 shadow-[0_4px_16px_rgba(42,53,80,0.04)]"
            >
              <h3 className="mb-4 font-['Space_Mono'] text-[14px]">{group}/</h3>
              <div className="skill-list grid gap-2.5">
                {items.map(([label, Icon, tone], index) => (
                  <div
                    key={label}
                    className="skill-row flex items-center gap-2 font-['Space_Mono'] text-[12px] text-[var(--ink-light)]"
                  >
                    <span className="tree-prefix select-none text-[var(--accent)]">
                      {index === items.length - 1 ? '`--' : '|--'}
                    </span>
                    <Icon className={toneMap[tone]} />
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
