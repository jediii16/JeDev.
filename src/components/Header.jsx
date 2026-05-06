function Header({ navigation, activeSection, navTime }) {
  return (
    <nav className="site-nav fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-4 border-b border-[var(--cloud-mid)] bg-[rgba(232,237,243,0.85)] px-8 py-4 font-['Space_Mono'] text-[13px] backdrop-blur-[16px] max-[900px]:px-5 max-[900px]:py-[14px] max-[640px]:flex-wrap max-[640px]:justify-center max-[640px]:gap-2.5">
      <a
        href="#hero"
        className="nav-logo inline-flex select-none items-center gap-2 font-bold tracking-[1px]"
      >
        JeDev. <span className="blink inline-block h-[14px] w-2 animate-[blink_1s_step-end_infinite] bg-[var(--accent)]" />
      </a>
      <div className="nav-links flex gap-6 max-[640px]:w-full max-[640px]:flex-wrap max-[640px]:justify-center max-[640px]:gap-3">
        {navigation.map(([label, href]) => (
          <a
            key={label}
            href={href}
            className={`relative px-0 py-1 transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[var(--accent)] after:transition-[width] after:duration-300 hover:text-[var(--ink)] hover:after:w-full ${
              activeSection === href.slice(1)
                ? 'active text-[var(--ink)] after:w-full'
                : 'text-[var(--ink-light)]'
            }`}
          >
            {label}
          </a>
        ))}
      </div>
      <div className="nav-status flex select-none items-center gap-2 text-[11px] text-[var(--ink-light)] max-[900px]:hidden">
        <span className="dot h-1.5 w-1.5 rounded-full bg-[var(--terminal-green)] animate-[pulseDot_2s_infinite]" />
        <span>{navTime}</span>
      </div>
    </nav>
  );
}

export default Header;
