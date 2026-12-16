import { useState, useEffect } from 'react';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';
import './Header.css';

const NAV_LINKS = ['Home', 'About', 'Issues', 'Articles', 'Team', 'Contact'];

const Header = ({ theme, onToggleTheme, bookmarkCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 36);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(progress);

      const sections = NAV_LINKS.map((name) =>
        document.getElementById(name.toLowerCase())
      ).filter(Boolean);

      const current = sections.reduce((closest, section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 140) {
          return section.id;
        }
        return closest;
      }, 'home');

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'glass sticky' : ''}`}>
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="container header-container">
        <div className="logo">
          <a href="#home">
            Innovate<span>X</span>
          </a>
        </div>

        <nav className="nav" aria-label="Primary Navigation">
          <ul className="nav-list">
            {NAV_LINKS.map((link) => {
              const id = link.toLowerCase();
              return (
                <li key={link}>
                  <a
                    href={`#${id}`}
                    className={`nav-link ${activeSection === id ? 'active' : ''}`}
                  >
                    {link}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          {bookmarkCount > 0 && (
            <a
              href="#articles"
              className="saved-pill"
              title={`${bookmarkCount} saved article${bookmarkCount === 1 ? '' : 's'}`}
            >
              Saved ({bookmarkCount})
            </a>
          )}
          <a href="#contact" className="btn btn-primary header-cta">
            Subscribe
          </a>
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-drawer glass">
          <ul className="mobile-nav-list">
            {NAV_LINKS.map((link) => {
              const id = link.toLowerCase();
              return (
                <li key={link}>
                  <a
                    href={`#${id}`}
                    className={`mobile-nav-link ${activeSection === id ? 'active' : ''}`}
                    onClick={handleLinkClick}
                  >
                    {link}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
