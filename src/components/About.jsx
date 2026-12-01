import React from 'react';

export default function About({ djData }) {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-grid">
          {/* Visual Avatar Card */}
          <div className="about-image-card">
            <div className="about-image-inner">
              <img
                src={djData.aboutPhoto || '/assets/dj-phillips-photo.jpg'}
                alt={`Foto resmi ${djData.artistName}`}
                width="440"
                height="513"
                loading="lazy"
                onError={(e) => {
                  if (!e.currentTarget.src.endsWith('/assets/dj-avatar.svg')) {
                    e.currentTarget.src = '/assets/dj-avatar.svg';
                  }
                }}
              />
            </div>
            <div className="about-badge-exp">
              <span className="big">18+</span>
              <span className="sub">Music</span>
            </div>
          </div>

          {/* Bio & Stats */}
          <div className="about-content">
            <div className="section-tag">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>Profile Produser &amp; DJ</span>
            </div>
            
            <h2 className="section-title">
              THE ART OF SOUNDS
            </h2>
            
            <p className="about-bio-text">{djData.fullBio}</p>

            {/* Stats Counter */}
            <div className="stats-grid">
              {djData.stats.map((stat, idx) => (
                <div key={idx} className="stat-card">
                  <div className="stat-number">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div>
              <a
                href="#contact"
                className="btn btn-neon"
                aria-label="Hubungi kami untuk kolaborasi atau booking event"
              >
                <span>Hubungi Untuk Kolaborasi</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
