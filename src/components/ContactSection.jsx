import SectionLoader from './SectionLoader';

function ContactSection({
  socials,
  contactItems,
  handleCopy,
  form,
  setForm,
  mailtoHref,
}) {
  return (
    <section id="contact" className="section-shell content-shell">
      <SectionLoader text="opening /etc/contact.conf..." />
      <div className="section-reveal">
        <div className="contact-terminal">
          <div className="terminal-bar">
            <span className="terminal-dot r" />
            <span className="terminal-dot y" />
            <span className="terminal-dot g" />
            <span className="terminal-title">contact - jed@cloud:~</span>
          </div>
          <div className="contact-body">
            <div className="terminal-text">
              <div>
                <span className="prompt">jed@cloud:~$</span> cat contact.txt
              </div>
              {contactItems.map(([key, value, Icon]) => (
                <div key={key} className="contact-line">
                  <span className="prompt">{'>'}</span>
                  <button
                    type="button"
                    className="contact-meta"
                    onClick={() => handleCopy(key === 'email' ? value : '+639759330520')}
                    aria-label={`Copy ${key}`}
                  >
                    <Icon />
                    <span>{value}</span>
                  </button>
                </div>
              ))}
              <div>
                <span className="prompt">jed@cloud:~$</span> ls socials/
              </div>
              <div className="social-line">
                {socials.map(([label, href, Icon]) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="social-link">
                    <Icon />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div className="terminal-form">
              <label>
                <span className="prompt">$ name</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder="your name"
                />
              </label>
              <label>
                <span className="prompt">$ email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  placeholder="your@email.com"
                />
              </label>
              <label>
                <span className="prompt">$ message</span>
                <textarea
                  rows="6"
                  value={form.message}
                  onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                  placeholder="type a message..."
                />
              </label>
              <a href={mailtoHref} className="terminal-button submit">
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
