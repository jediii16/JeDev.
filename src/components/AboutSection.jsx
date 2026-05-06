import SectionLoader from './SectionLoader';

function AboutSection() {
  return (
    <section
      id="about"
      className="section-shell content-shell mx-auto w-[min(100%-1.2rem,1180px)] px-0 py-20 md:py-[100px] lg:w-[min(100%-2rem,1180px)]"
    >
      <SectionLoader text="loading about.md..." />
      <div className="section-reveal will-change-[transform,opacity]">
        <div className="about-card relative overflow-hidden rounded-2xl border border-[var(--cloud-soft)] bg-[var(--cloud-white)] px-5 py-6 shadow-[0_8px_32px_rgba(42,53,80,0.06)] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-[var(--accent)] sm:px-6 sm:py-8 lg:px-12 lg:py-12">
          <h2 className="mb-6 font-['Space_Mono'] text-[24px]">// about</h2>
          <p className="m-0 text-[14px] leading-[1.9] text-[var(--ink-light)]">
            Frontend developer from Ateneo de Zamboanga University, currently a 3rd-year
            Computer Science student building cleaner interfaces and better user experiences.
          </p>
          <div className="about-tags mt-6 flex flex-wrap gap-2">
            {['frontend web developer', 'adzu', '3rd year', 'computer science'].map((tag) => (
              <span
                key={tag}
                className="select-none rounded-md border border-[var(--cloud-mid)] bg-[var(--bg)] px-[14px] py-1.5 font-['Space_Mono'] text-[11px] text-[var(--ink-light)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
