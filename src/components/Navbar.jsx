import { useState } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Education', '#education'],
    ['Experience', '#experience'],
    ['Projects', '#projects'],
    ['Achievements', '#achievements'],
    ['Contact', '#contact']
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo">
        <span className="logo-icon"><Code2 size={25} /></span>
        <span>Arun<span className="logo-highlight">.</span></span>
      </a>

      <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
        {links.map(([name, link]) => (
          <a
            key={name}
            href={link}
            onClick={() => setMenuOpen(false)}
          >
            {name}
          </a>
        ))}
      </div>

      <a href="#contact" className="nav-hire">
        Let's Talk <span>↗</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X size={27} /> : <Menu size={27} />}
      </button>
    </nav>
  );
}

export default Navbar;