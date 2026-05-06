function SplashScreen({ hidden }) {
  if (hidden) return null;

  return (
    <div
      className="splash-screen fixed inset-0 z-[60] grid place-items-center bg-[radial-gradient(circle_at_top,rgba(122,174,212,0.12),transparent_34%),linear-gradient(180deg,#1f2738_0%,#283449_100%)]"
      aria-hidden="true"
    >
      <div className="splash-panel w-[min(720px,calc(100%-2rem))] rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(27,34,48,0.94)] p-6 font-['Space_Mono'] text-[rgba(255,255,255,0.84)] shadow-[0_28px_80px_rgba(0,0,0,0.28)]">
        <p className="splash-tag splash-line m-0 text-[11px] uppercase tracking-[0.18em] text-[rgba(138,170,240,0.9)]">
          booting / jedev.cloud
        </p>
        <h1 className="splash-title splash-line mt-3 flex items-center gap-1 text-[clamp(2.3rem,5vw,4.2rem)] leading-none text-white">
          <span>{'<JeDev. />'}</span>
          <span className="splash-cursor text-[var(--terminal-green)]">_</span>
        </h1>
        <div className="splash-code splash-line mt-[18px] text-[13px] leading-[1.8] text-[rgba(138,170,240,0.92)]">
          <p>{'import Portfolio from "./HeroSection.jsx";'}</p>
          <p>{'const mode = "cloud-terminal";'}</p>
          <p>{'render(<Portfolio />);'}</p>
        </div>
        <div className="splash-progress splash-line mt-[18px] h-2 overflow-hidden rounded-full bg-[rgba(255,255,255,0.08)]">
          <div className="splash-progress-fill h-full w-0 rounded-[inherit] bg-[linear-gradient(90deg,#7aaed4,#8aaaf0,#dce6f2)]" />
        </div>
        <div className="splash-log mt-[18px] text-[12px] leading-[1.9] text-[rgba(255,255,255,0.72)]">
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
