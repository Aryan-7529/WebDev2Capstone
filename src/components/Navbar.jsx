import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDarkMode } from '../hooks/useDarkMode';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggle } = useDarkMode();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const navClass = scrolled || !isHome
    ? 'navbar navbar--solid'
    : 'navbar navbar--transparent';

  return (
    <nav className={navClass} id="main-navbar">
      <div className="navbar__inner container-main">
        {/* Logo */}
        <Link to="/" className="navbar__logo" id="navbar-logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="var(--color-terracotta)" />
            <path d="M8 22V14L16 8L24 14V22H20V17H12V22H8Z" fill="white" />
          </svg>
          <span>UrbanDweller</span>
        </Link>

        {/* Desktop Nav */}
        <div className="navbar__links">
          <Link to="/" className={`navbar__link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/listings" className={`navbar__link ${location.pathname === '/listings' ? 'active' : ''}`}>Listings</Link>
          <Link to="/dashboard" className={`navbar__link ${location.pathname === '/dashboard' ? 'active' : ''}`}>Dashboard</Link>
        </div>

        {/* Actions */}
        <div className="navbar__actions">
          {/* Dark Mode Toggle */}
          <button
            className="navbar__toggle-dark"
            onClick={toggle}
            aria-label="Toggle dark mode"
            id="dark-mode-toggle"
          >
            {isDark ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            )}
          </button>

          <Link to="/listings" className="btn-primary navbar__cta" id="cta-list-property">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14" />
            </svg>
            List Property
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="navbar__hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            id="hamburger-btn"
          >
            <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`}></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="navbar__mobile" id="mobile-menu">
          <Link to="/" className="navbar__mobile-link">Home</Link>
          <Link to="/listings" className="navbar__mobile-link">Listings</Link>
          <Link to="/dashboard" className="navbar__mobile-link">Dashboard</Link>
          <Link to="/listings" className="btn-primary" style={{ marginTop: '1rem', justifyContent: 'center' }}>List Property</Link>
        </div>
      )}
    </nav>
  );
}
