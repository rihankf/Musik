import React from 'react';

export default function Footer({ djData }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="nav-brand" style={{ marginBottom: '0.5rem' }} aria-label={`${djData.artistName} - Home`}>
              <div className="nav-logo-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <line x1="12" y1="2" x2="12" y2="22"></line>
                  <line x1="8" y1="6" x2="8" y2="18"></line>
                  <line x1="4" y1="10" x2="4" y2="14"></line>
                  <line x1="16" y1="6" x2="16" y2="18"></line>
                  <line x1="20" y1="10" x2="20" y2="14"></line>
                </svg>
              </div>
              <span className="nav-brand-text">
                <span>{djData.artistName}</span>
              </span>
            </a>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
              {djData.tagline}
            </p>
          </div>

          <div className="footer-socials">
            <a
              href={djData.socialLinks.spotify}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="Profil Artis Resmi Spotify"
              title="Spotify"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
              </svg>
            </a>
            <a
              href={djData.socialLinks.appleMusic}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="Profil Artis Resmi Apple Music"
              title="Apple Music"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" fill="currentColor" />
                <circle cx="18" cy="16" r="3" fill="currentColor" />
              </svg>
            </a>
            <a
              href={djData.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="Akun Instagram Resmi"
              title="Instagram"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a
              href={djData.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="Kanal YouTube Resmi"
              title="YouTube"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024–2025 {djData.artistName}. All Rights Reserved. Music distributed via Spotify, Apple Music &amp; Global Platforms.</p>
          
        </div>
      </div>
    </footer>
  );
}
