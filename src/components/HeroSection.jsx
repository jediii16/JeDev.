import { FaFileLines } from "react-icons/fa6";
import portrait from "../shoot_177.png";

function HeroSection({ heroLines }) {
  return (
    <section
      id="hero"
      className="hero section-shell mx-auto flex min-h-screen w-[min(100%-2rem,1180px)] items-center px-0 pb-20 pt-[120px] max-[640px]:w-[min(100%-1.2rem,1180px)] max-[640px]:pt-[140px]"
    >
      <div className="hero-grid relative grid min-h-[calc(100vh-200px)] w-full grid-cols-[minmax(0,620px)_minmax(0,1fr)] items-center gap-y-0 [column-gap:4vw] max-[900px]:min-h-0 max-[900px]:grid-cols-1 max-[900px]:gap-7 max-[900px]:[column-gap:0] max-[640px]:gap-7">
        <div className="hero-terminal relative z-[2] overflow-hidden rounded-[14px] border border-[rgba(255,255,255,0.05)] bg-[var(--terminal-bg)] shadow-[0_20px_60px_rgba(42,53,80,0.15)] max-[640px]:order-2">
          <div className="terminal-bar flex items-center gap-1.5 border-b border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.04)] px-4 py-3">
            <span className="terminal-dot r h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
            <span className="terminal-dot y h-2.5 w-2.5 rounded-full bg-[#ffd93d]" />
            <span className="terminal-dot g h-2.5 w-2.5 rounded-full bg-[#6bcb77]" />
            <span className="terminal-title flex-1 text-center font-['Space_Mono'] text-[11px] text-[rgba(255,255,255,0.3)]">
              jed@cloud:~
            </span>
          </div>
          <div className="terminal-body min-h-[430px] px-5 py-7 font-['Space_Mono'] text-[14px] leading-[1.75] text-[rgba(255,255,255,0.84)] sm:px-6">
            {heroLines.map(([kind, value], index) => (
              <div
                key={`${kind}-${value}-${index}`}
                className={`hero-line flex items-center gap-2 ${
                  kind === "prompt" ? "prompt text-[var(--terminal-green)]" : ""
                } ${kind === "output" ? "text-[rgba(255,255,255,0.68)]" : ""} ${
                  kind === "cmd" ? "text-white" : ""
                }`}
              >
                {kind === "prompt" && <span>{value} </span>}
                {kind === "cmd" && <strong>{value}</strong>}
                {kind === "output" && <span>{value}</span>}
                {kind === "code" && (
                  <span className="code-line text-[rgba(138,170,240,0.95)]">
                    {value}
                  </span>
                )}
                {index === heroLines.length - 1 && (
                  <span className="cursor ml-1.5 inline-block h-[15px] w-2 animate-[blink_1s_step-end_infinite] align-text-bottom bg-[var(--terminal-green)]" />
                )}
              </div>
            ))}
            <div className="hero-actions mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="/JedEdisonTenorio_CV.pdf"
                target="_blank"
                rel="noreferrer"
                className="terminal-button inline-flex select-none items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2 font-['Space_Mono'] text-[12px] text-white transition-[transform,background-color] duration-300 hover:-translate-y-0.5"
              >
                <FaFileLines />
                view cv
              </a>
              <a
                href="#projects"
                className="terminal-button ghost inline-flex select-none items-center justify-center gap-2 rounded-md bg-[rgba(255,255,255,0.08)] px-4 py-2 font-['Space_Mono'] text-[12px] text-[rgba(255,255,255,0.84)] transition-[transform,background-color] duration-300 hover:-translate-y-0.5"
              >
                open projects
              </a>
            </div>
          </div>
        </div>
        <div
          className="hero-portrait-wrap pointer-events-none relative flex min-h-[min(92vh,1040px)] items-end justify-end [-margin-left:4vw] [-margin-right:25vw] mt-[-8vh] overflow-visible max-[1200px]:[-margin-right:18vw] max-[1024px]:[-margin-right:10vw] max-[900px]:min-h-0 max-[900px]:justify-center max-[900px]:m-0 max-[640px]:order-1"
          aria-hidden="true"
        >
          <img
            className="hero-portrait relative right-[-22vw] h-[min(92vh,1040px)] w-[min(70vw,1200px)] max-w-none object-contain object-bottom-right [filter:drop-shadow(0_30px_70px_rgba(42,53,80,0.2))] max-[1600px]:right-[-17vw] max-[1400px]:right-[-10vw] max-[1400px]:w-[min(64vw,940px)] max-[1200px]:right-[-7vw] max-[1200px]:w-[min(62vw,860px)] max-[1024px]:right-[-3vw] max-[1024px]:w-[min(60vw,760px)] max-[900px]:right-0 max-[900px]:h-auto max-[900px]:max-h-[72vh] max-[900px]:w-[min(88vw,520px)] max-[640px]:w-[84vw] max-[640px]:max-h-[58vh]"
            src={portrait}
            alt=""
            draggable="false"
          />
          <span className="hero-pill hero-pill-name absolute right-[-9%] top-[29%] inline-flex select-none items-center justify-center whitespace-nowrap rounded-full border border-[rgba(255,255,255,0.55)] bg-[rgba(255,255,255,0.84)] px-[22px] py-3 font-['Space_Mono'] text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--ink)] shadow-[0_18px_40px_rgba(42,53,80,0.14)] backdrop-blur-[14px] max-[1600px]:right-[6%] max-[1600px]:top-[24%] max-[1400px]:right-[4%] max-[1400px]:top-[27%] max-[1200px]:right-[8%] max-[1200px]:top-[25%] max-[1024px]:right-[11%] max-[1024px]:top-[23%] max-[900px]:right-[18%] max-[900px]:top-[12%] max-[640px]:right-[12%] max-[640px]:top-[10%] max-[640px]:px-[18px] max-[640px]:py-[10px] max-[640px]:text-[11px]">
            Jed Tenorio
          </span>
          <span className="hero-pill hero-pill-role absolute bottom-[27%] right-[-36.5%] inline-flex select-none items-center justify-center whitespace-nowrap rounded-full border border-[rgba(255,255,255,0.55)] bg-[rgba(255,255,255,0.84)] px-[22px] py-3 font-['Space_Mono'] text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--ink)] shadow-[0_18px_40px_rgba(42,53,80,0.14)] backdrop-blur-[14px] max-[1600px]:right-[-16%] max-[1400px]:bottom-[25%] max-[1400px]:right-[-10%] max-[1200px]:bottom-[24%] max-[1200px]:right-[-6%] max-[1024px]:bottom-[23%] max-[1024px]:right-[0%] max-[900px]:bottom-[26%] max-[900px]:right-[8%] max-[640px]:right-[4%] max-[640px]:bottom-[22%] max-[640px]:px-[18px] max-[640px]:py-[10px] max-[640px]:text-[11px]">
            Frontend Developer
          </span>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
