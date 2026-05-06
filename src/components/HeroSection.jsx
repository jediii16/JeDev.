import { FaFileLines } from 'react-icons/fa6';
import portrait from '../shoot_177.png';

function HeroSection({ heroLines }) {
  return (
    <section id="hero" className="hero section-shell">
      <div className="hero-grid">
        <div className="hero-terminal">
          <div className="terminal-bar">
            <span className="terminal-dot r" />
            <span className="terminal-dot y" />
            <span className="terminal-dot g" />
            <span className="terminal-title">jed@cloud:~</span>
          </div>
          <div className="terminal-body">
            {heroLines.map(([kind, value], index) => (
              <div key={`${kind}-${value}-${index}`} className={`hero-line ${kind}`}>
                {kind === 'prompt' && <span>{value} </span>}
                {kind === 'cmd' && <strong>{value}</strong>}
                {kind === 'output' && <span>{value}</span>}
                {kind === 'code' && <span className="code-line">{value}</span>}
                {index === heroLines.length - 1 && <span className="cursor" />}
              </div>
            ))}
            <div className="hero-actions">
              <a href="/JedEdisonTenorio_CV.pdf" target="_blank" rel="noreferrer" className="terminal-button">
                <FaFileLines />
                view cv
              </a>
              <a href="#projects" className="terminal-button ghost">
                open projects
              </a>
            </div>
          </div>
        </div>
        <div className="hero-portrait-wrap" aria-hidden="true">
          <img className="hero-portrait" src={portrait} alt="" />
          <span className="hero-pill hero-pill-name">Jed Tenorio</span>
          <span className="hero-pill hero-pill-role">Frontend Developer</span>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
