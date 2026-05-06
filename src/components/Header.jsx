function Header({ navigation, activeSection, navTime }) {
  return (
    <nav className="site-nav">
      <a href="#hero" className="nav-logo">
        JeDev. <span className="blink" />
      </a>
      <div className="nav-links">
        {navigation.map(([label, href]) => (
          <a key={label} href={href} className={activeSection === href.slice(1) ? 'active' : ''}>
            {label}
          </a>
        ))}
      </div>
      <div className="nav-status">
        <span className="dot" />
        <span>{navTime}</span>
      </div>
    </nav>
  );
}

export default Header;
