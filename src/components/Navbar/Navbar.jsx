import { useState } from 'react';
import { NAVIGATION_ITEMS, PROFILE_DATA } from '../../data';
import { SunIcon, MoonIcon, MenuIcon, CloseIcon } from '../Icons/Icons';
import './Navbar.css';

/**
 * Sticky top navigation bar shared across all pages, with active route
 * indicator, responsive mobile drawer, and light/dark theme toggle.
 */
export function Navbar({ theme, currentPath, onNavigate, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (event, path) => {
    onNavigate(event, path);
    setIsMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a
          href="/"
          className="navbar__brand"
          aria-label={`${PROFILE_DATA.fullName} — Home`}
          onClick={(event) => handleNavClick(event, '/')}
        >
          <span className="navbar__logo" aria-hidden="true">
            {PROFILE_DATA.initials}
          </span>
          <span className="navbar__name">{PROFILE_DATA.fullName}</span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul
            id="primary-navigation-list"
            className={`navbar__list ${isMenuOpen ? 'navbar__list--open' : ''}`}
          >
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <li key={item.id} className="navbar__item">
                  <a
                    href={item.path}
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => handleNavClick(event, item.path)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="navbar__theme-btn"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            title={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            className="navbar__menu-btn"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation-list"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </nav>
      </div>
    </header>
  );
}
