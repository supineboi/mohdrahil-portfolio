
import { useEffect, useRef, useState } from 'react';
import {
  FiArrowUpRight, FiCheck, FiMenu, FiMonitor, FiMoon, FiSettings, FiSun, FiX,
} from 'react-icons/fi';
import { personalInfo } from '../../data/resumeData';
import { COLOR_PALETTES } from '../../hooks/useTheme';

const themeOptions = [
  { value: 'light', label: 'Light', Icon: FiSun },
  { value: 'dark', label: 'Dark', Icon: FiMoon },
  { value: 'system', label: 'System', Icon: FiMonitor },
];

const navItems = [
  ['About', '#about'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Education', '#education'],
  ['Contact', '#contact'],
];

const Header = ({
  themePreference,
  onThemePreferenceChange,
  palettePreference,
  onPalettePreferenceChange,
}) => {
  const [open, setOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeControlRef = useRef(null);
  const themeButtonRef = useRef(null);
  const selectedPalette = COLOR_PALETTES.find(({ id }) => id === palettePreference);

  useEffect(() => {
    if (!themeMenuOpen) return undefined;

    const closeOnOutsideClick = event => {
      if (!themeControlRef.current?.contains(event.target)) setThemeMenuOpen(false);
    };
    const closeOnEscape = event => {
      if (event.key === 'Escape') {
        setThemeMenuOpen(false);
        themeButtonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [themeMenuOpen]);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a href="#home" className="wordmark" onClick={() => setOpen(false)}>
          <svg className="wordmark-logo" viewBox="0 0 640 112" role="img" aria-label="Mohd Rahil Khan — Full Stack Engineer">
            <use href={`${import.meta.env.BASE_URL}logo.svg#logo-mark`} />
          </svg>
        </a>
        <div className={`nav-links ${open ? 'nav-links-open' : ''}`}>
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-resume" href={personalInfo.resume} target="_blank" rel="noreferrer">
            Resume <FiArrowUpRight />
          </a>
        </div>
        <div className="nav-actions">
          <div className="theme-control" ref={themeControlRef}>
            <button
              ref={themeButtonRef}
              className="theme-toggle"
              type="button"
              onClick={() => setThemeMenuOpen(current => !current)}
              aria-label={`Appearance: ${themePreference}. Palette: ${selectedPalette.label}`}
              aria-expanded={themeMenuOpen}
              aria-controls="theme-menu"
              title={`${selectedPalette.label} palette · ${themePreference} appearance`}
            >
              <FiSettings aria-hidden="true" />
            </button>
            {themeMenuOpen && (
              <div className="theme-menu" id="theme-menu">
                <p className="theme-menu-heading">Appearance</p>
                <div role="group" aria-label="Choose dark or light appearance">
                  {themeOptions.map(({ value, label, Icon }) => (
                    <button
                      key={value}
                      className="theme-option"
                      type="button"
                      aria-pressed={themePreference === value}
                      onClick={() => {
                        onThemePreferenceChange(value);
                        setThemeMenuOpen(false);
                      }}
                    >
                      <Icon aria-hidden="true" />
                      <span>{label}</span>
                      {themePreference === value && <FiCheck aria-hidden="true" />}
                    </button>
                  ))}
                </div>
                <div className="theme-menu-divider" />
                <p className="theme-menu-heading">Color palette</p>
                <div role="group" aria-label="Choose color palette">
                  {COLOR_PALETTES.map(({ id, label, swatches }) => (
                    <button
                      key={id}
                      className="theme-option palette-option"
                      type="button"
                      aria-pressed={palettePreference === id}
                      onClick={() => onPalettePreferenceChange(id)}
                    >
                      <span className="palette-swatches" aria-hidden="true">
                        {swatches.map(color => (
                          <i key={color} style={{ backgroundColor: color }} />
                        ))}
                      </span>
                      <span className="palette-option-name">{label}</span>
                      {palettePreference === id && <FiCheck aria-hidden="true" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;