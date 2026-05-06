import SectionLoader from './SectionLoader';

function ContactSection({
  socials,
  contactItems,
  handleCopy,
  copiedItem,
  form,
  setForm,
  mailtoHref,
}) {
  return (
    <section
      id="contact"
      className="section-shell content-shell mx-auto w-[min(100%-1.2rem,1180px)] px-0 py-20 md:py-[100px] lg:w-[min(100%-2rem,1180px)]"
    >
      <SectionLoader text="opening /etc/contact.conf..." />
      <div className="section-reveal will-change-[transform,opacity]">
        <div className="contact-terminal relative z-[2] overflow-hidden rounded-[14px] border border-[rgba(255,255,255,0.05)] bg-[var(--terminal-bg)] shadow-[0_20px_60px_rgba(42,53,80,0.15)]">
          <div className="terminal-bar flex items-center gap-1.5 border-b border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.04)] px-4 py-3">
            <span className="terminal-dot r h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
            <span className="terminal-dot y h-2.5 w-2.5 rounded-full bg-[#ffd93d]" />
            <span className="terminal-dot g h-2.5 w-2.5 rounded-full bg-[#6bcb77]" />
            <span className="terminal-title flex-1 text-center font-['Space_Mono'] text-[11px] text-[rgba(255,255,255,0.3)]">
              contact - jed@cloud:~
            </span>
          </div>
          <div className="contact-body grid gap-7 px-5 py-6 font-['Space_Mono'] text-[13px] leading-8 text-[rgba(255,255,255,0.84)] sm:px-6 sm:py-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-7 lg:px-8">
            <div className="terminal-text text-[rgba(255,255,255,0.76)]">
              <div>
                <span className="prompt text-[var(--terminal-green)]">jed@cloud:~$</span> cat contact.txt
              </div>
              {contactItems.map(([key, value, Icon]) => (
                <div key={key} className="contact-line grid grid-cols-[auto_1fr] items-center gap-3">
                  <span className="prompt text-[var(--terminal-green)]">{'>'}</span>
                  <button
                    type="button"
                    className="contact-meta cursor-pointer inline-flex select-none items-center justify-start gap-2 bg-transparent p-0 text-left text-[var(--accent-glow)] transition-[transform,color] duration-300 hover:-translate-y-0.5 hover:text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-[rgba(138,170,240,0.45)] focus-visible:outline-offset-4"
                    onClick={() => handleCopy(key, key === 'email' ? value : '+639759330520')}
                    aria-label={`Copy ${key}`}
                  >
                    <Icon />
                    <span>{value}</span>
                    {copiedItem === key && (
                      <span className="text-[10px] uppercase tracking-[0.12em] text-white/70">
                        copied
                      </span>
                    )}
                  </button>
                </div>
              ))}
              <div>
                <span className="prompt text-[var(--terminal-green)]">jed@cloud:~$</span> ls socials/
              </div>
              <div className="social-line mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {socials.map(([label, href, Icon]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="social-link inline-flex select-none items-center gap-1.5 rounded-md bg-[rgba(255,255,255,0.05)] px-[14px] py-1.5 text-[12px] text-[rgba(255,255,255,0.74)] transition-[transform,background-color,color] duration-300 hover:-translate-y-0.5"
                  >
                    <Icon />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div className="terminal-form grid gap-3">
              <label className="grid gap-1.5">
                <span className="prompt text-[var(--terminal-green)]">$ name</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder="your name"
                  className="select-text rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-3 py-2.5 text-white outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[rgba(255,255,255,0.34)] focus:border-[rgba(138,170,240,0.45)] focus:shadow-[0_0_0_3px_rgba(138,170,240,0.12)]"
                />
              </label>
              <label className="grid gap-1.5">
                <span className="prompt text-[var(--terminal-green)]">$ email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  placeholder="your@email.com"
                  className="select-text rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-3 py-2.5 text-white outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[rgba(255,255,255,0.34)] focus:border-[rgba(138,170,240,0.45)] focus:shadow-[0_0_0_3px_rgba(138,170,240,0.12)]"
                />
              </label>
              <label className="grid gap-1.5">
                <span className="prompt text-[var(--terminal-green)]">$ message</span>
                <textarea
                  rows="6"
                  value={form.message}
                  onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                  placeholder="type a message..."
                  className="select-text rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-3 py-2.5 text-white outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[rgba(255,255,255,0.34)] focus:border-[rgba(138,170,240,0.45)] focus:shadow-[0_0_0_3px_rgba(138,170,240,0.12)]"
                />
              </label>
              <a
                href={mailtoHref}
                className="terminal-button submit mt-2 inline-flex w-fit select-none items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2 font-['Space_Mono'] text-[12px] text-white transition-[transform,background-color] duration-300 hover:-translate-y-0.5"
              >
                send message
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
