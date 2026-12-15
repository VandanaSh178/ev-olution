import './Navbar.css';
import { useState } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`nav ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
      <div className="nav-logo">EV-olution</div>

      <button
        className={`hamburger ${menuOpen ? 'open' : ''}`}
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
      >
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </button>

      <ul className="nav-menu" id="primary-navigation">
        <li><a href="#home" onClick={closeMenu}>Home</a></li>
        <li><a href="#explore" onClick={closeMenu}>Explore</a></li>
        <li><a href="#about" onClick={closeMenu}>About</a></li>
        <li><a href="#contact" className="nav-contact" onClick={closeMenu}>Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
