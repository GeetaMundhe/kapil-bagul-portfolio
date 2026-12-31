
import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="/" className="brand" onClick={closeMenu}>
          G<span>B</span>
        </a>

        <nav className={`desktop-nav ${menuOpen ? "mobile-open" : ""}`}>
          <a href="#hero-badge" onClick={closeMenu}>Home</a>
          <a href="#about-me" onClick={closeMenu}>About</a>
          <a href="#technical-skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#work-experience" onClick={closeMenu}>Experience</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>

          <a href="#contact" className="mobile-contact" onClick={closeMenu}>
            Contact <span>↗</span>
          </a>
        </nav>

        <a href="#contact" className="nav-cta desktop-contact">
          Contact <span>↗</span>
        </a>

        <button
          type="button"
          className={`mobile-menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Header;
