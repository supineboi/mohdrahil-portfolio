
import { useState } from 'react';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import { personalInfo } from '../../data/resumeData';

const navItems = [
  ['About', '#about'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Education', '#education'],
  ['Contact', '#contact'],
];

const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a href="#home" className="wordmark" onClick={() => setOpen(false)}>
          MRK<span className="wordmark-dot">.</span>
        </a>
        <div className={`nav-links ${open ? 'nav-links-open' : ''}`}>
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-resume" href={personalInfo.resume} target="_blank" rel="noreferrer">
            Resume <FiArrowUpRight />
          </a>
        </div>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
    </header>
  );
};

export default Header;