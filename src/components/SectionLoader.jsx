function SectionLoader({ text }) {
  return (
    <div className="section-loader mb-6 flex select-none items-center gap-3 font-['Space_Mono'] text-[11px] text-[var(--accent)]">
      <span>{text}</span>
      <span className="loader-bar relative inline-block h-[3px] w-[120px] overflow-hidden rounded-[2px] bg-[var(--cloud-mid)]">
        <span className="loader-fill absolute inset-0 w-0 bg-[var(--accent)]" />
      </span>
    </div>
  );
}

export default SectionLoader;
