import SectionLoader from './SectionLoader';

function AboutSection() {
  return (
    <section id="about" className="section-shell content-shell">
      <SectionLoader text="loading about.md..." />
      <div className="section-reveal">
        <div className="about-card">
          <h2>// about</h2>
          <p>
            Frontend developer from Ateneo de Zamboanga University, currently a 3rd-year
            Computer Science student building cleaner interfaces and better user experiences.
          </p>
          <div className="about-tags">
            <span>frontend web developer</span>
            <span>adzu</span>
            <span>3rd year</span>
            <span>computer science</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
