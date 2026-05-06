function SplashScreen({ hidden }) {
  if (hidden) return null;

  return (
    <div className="splash-screen" aria-hidden="true">
      <div className="splash-panel">
        <p className="splash-tag splash-line">booting / jedev.cloud</p>
        <h1 className="splash-title splash-line">
          <span>{'<JeDev. />'}</span>
          <span className="splash-cursor">_</span>
        </h1>
        <div className="splash-code splash-line">
          <p>{'import Portfolio from "./HeroSection.jsx";'}</p>
          <p>{'const mode = "cloud-terminal";'}</p>
          <p>{'render(<Portfolio />);'}</p>
        </div>
        <div className="splash-progress splash-line">
          <div className="splash-progress-fill" />
        </div>
        <div className="splash-log">
          <p className="splash-line">$ scanning /usr/local/skills/...</p>
          <p className="splash-line">$ loading hero terminal...</p>
          <p className="splash-line">$ syncing clouds and rain mode...</p>
          <p className="splash-line">$ ready</p>
        </div>
      </div>
    </div>
  );
}

export default SplashScreen;
