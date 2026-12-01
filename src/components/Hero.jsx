import React from 'react';

export default function Hero({ djData }) {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-grid">
          {/* Left Text */}
          <div className="hero-content">
            <div className="hero-pill">
              <span className="equalizer" aria-hidden="true">
                <span className="equalizer-bar" style={{ background: '#1ed760' }}></span>
                <span className="equalizer-bar" style={{ background: '#1ed760' }}></span>
                <span className="equalizer-bar" style={{ background: '#1ed760' }}></span>
              </span>
              <span>STREAM THE COLLECTION ON SPOTIFY &amp; APPLE MUSIC AND MORE</span>
            </div>

            <h1 className="hero-title">
              UNLEASH THE ENERGY <br></br>
              <span className="glow-cyan text-gradient">OF</span> &amp; ELECTRONIC MUSIC
            </h1>

            <p className="hero-desc">{djData.shortBio}</p>

            <div className="hero-cta">
              <a
                href={djData.socialLinks.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-spotify"
                aria-label="Dengarkan seluruh karya musik di Spotify (buka di tab baru)"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                </svg>
                <span>Dengarkan di Spotify</span>
              </a>

              <a
                href={djData.socialLinks.appleMusic}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-apple-music"
                aria-label="Dengarkan seluruh karya musik di Apple Music (buka di tab baru)"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" fill="currentColor" />
                  <circle cx="18" cy="16" r="3" fill="currentColor" />
                </svg>
                <span>Dengarkan di Apple Music</span>
              </a>
            </div>

            {/* Social Media Strip */}
            <div className="hero-social-strip">
              <span>Follow &amp; Stream:</span>
              <div className="hero-social-icons">
                <a
                  href={djData.socialLinks.appleMusic}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-icon"
                  aria-label="Dengarkan di Apple Music"
                  title="Apple Music"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 18V5l12-2v13" />
                    <circle cx="6" cy="18" r="3" fill="currentColor" />
                    <circle cx="18" cy="16" r="3" fill="currentColor" />
                  </svg>
                </a>
                <a
                  href={djData.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-icon"
                  aria-label="Kunjungi akun Instagram resmi kami"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a
                  href={djData.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-icon"
                  aria-label="Kunjungi channel YouTube resmi kami"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                </a>
                <a
                  href={djData.socialLinks.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-icon"
                  aria-label="Kunjungi akun TikTok resmi kami"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.49 6.27 6.27 0 0 0 1.87-4.48V8.71a8.31 8.31 0 0 0 4.9 1.58V6.85a4.85 4.85 0 0 1-1-.16z"/></svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="hero-visual">
            <div className="hero-card-glow" aria-hidden="true"></div>
            <div className="hero-card-inner">
              <div className="hero-logo-wrapper">
                <img
                  src={djData.heroLogo || '/assets/logo.png'}
                  alt={`Logo resmi ${djData.artistName}`}
                  className="hero-logo-img"
                  width="400"
                  height="400"
                  fetchPriority="high"
                  onError={(e) => {
                    if (!e.currentTarget.src.endsWith('/assets/dj-avatar.svg')) {
                      e.currentTarget.src = '/assets/dj-avatar.svg';
                    }
                  }}
                />
              </div>
              <div className="hero-floating-badge">
                <div className="hero-badge-info">
                  <h4>{djData.artistName}</h4>
                  <p>{djData.subTagline}</p>
                </div>
                <div className="equalizer" aria-hidden="true">
                  <div className="equalizer-bar"></div>
                  <div className="equalizer-bar"></div>
                  <div className="equalizer-bar"></div>
                  <div className="equalizer-bar"></div>
                  <div className="equalizer-bar"></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
