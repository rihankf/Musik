import React, { useState, useEffect } from 'react';

export default function Navbar({ artistName, spotifyUrl }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['home', 'featured', 'music', 'about', 'tour', 'contact'];
      const scrollPos = window.scrollY + 140;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="container">
        <a href="#home" className="nav-brand" aria-label={`${artistName} - Beranda`}>
          <div className="nav-logo-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="2" x2="12" y2="22"></line>
              <line x1="8" y1="6" x2="8" y2="18"></line>
              <line x1="4" y1="10" x2="4" y2="14"></line>
              <line x1="16" y1="6" x2="16" y2="18"></line>
              <line x1="20" y1="10" x2="20" y2="14"></line>
            </svg>
          </div>
          <span className="nav-brand-text">
            <span>{artistName}</span>
          </span>
        </a>

        {/* Navigation Menu */}
        <nav className={`nav-menu ${menuOpen ? 'open' : ''}`} id="navMenu" aria-label="Menu Navigasi Utama">
          <a
            href="#home"
            className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            Beranda
          </a>
          <a
            href="#featured"
            className={`nav-link ${activeSection === 'featured' ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            Spotlight
          </a>
          <a
            href="#music"
            className={`nav-link ${activeSection === 'music' ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            Karya Musik
          </a>
          <a
            href="#about"
            className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            Tentang DJ
          </a>
          <a
            href="#tour"
            className={`nav-link ${activeSection === 'tour' ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            Jadwal Gigs
          </a>
          <a
            href="#contact"
            className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            Booking &amp; Kontak
          </a>
        </nav>

        {/* Action Button & Toggle */}
        <div className="nav-actions">
          <a
            href={spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-spotify btn-sm"
            aria-label="Ikuti kami di Spotify (buka di tab baru)"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
            </svg>
            <span>Follow Spotify</span>
          </a>

          <button
            type="button"
            className={`nav-toggle ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
