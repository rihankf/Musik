import React, { useState } from 'react';

export default function Discography({ tracks, onSelectTrack, activeTrackId }) {
  const [filter, setFilter] = useState('all');

  const filteredTracks = filter === 'all'
    ? tracks
    : tracks.filter(t => t.type === filter);

  return (
    <section className="discography-section" id="music">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M9 18V5l12-2v13"></path>
              <circle cx="6" cy="18" r="3"></circle>
              <circle cx="18" cy="16" r="3"></circle>
            </svg>
            <span>Koleksi Karya Musik</span>
          </div>
          <h2 className="section-title">
            DISCOGRAPHY &amp; <span className="text-gradient">RELEASES</span>
          </h2>
          <p className="section-subtitle">
            Pilih lagu untuk mendengarkan di audio bar bawah atau klik ikon Spotify untuk memutar di platform Spotify.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="filter-tabs" role="tablist" aria-label="Filter kategori rilisan lagu">
          <button
            type="button"
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
            aria-pressed={filter === 'all'}
          >
            Semua Rilisan
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'original' ? 'active' : ''}`}
            onClick={() => setFilter('original')}
            aria-pressed={filter === 'original'}
          >
            Original Mix
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'remix' ? 'active' : ''}`}
            onClick={() => setFilter('remix')}
            aria-pressed={filter === 'remix'}
          >
            Remix &amp; VIP
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'liveset' ? 'active' : ''}`}
            onClick={() => setFilter('liveset')}
            aria-pressed={filter === 'liveset'}
          >
            Live Sets
          </button>
        </div>

        {/* Tracks Grid */}
        <div className="tracks-grid">
          {filteredTracks.map((track) => (
            <div
              key={track.id}
              className="track-card"
              style={{
                borderColor: activeTrackId === track.id ? 'var(--cyan-neon)' : undefined
              }}
            >
              <div className="track-cover-container">
                <img
                  src={track.coverArt}
                  alt={`Artwork cover lagu ${track.title}`}
                  className="track-cover-img"
                  width="340"
                  height="340"
                  loading="lazy"
                />
                <div className="track-cover-overlay">
                  <button
                    type="button"
                    className="track-play-btn"
                    onClick={() => onSelectTrack(track)}
                    aria-label={`Pilih dan aktifkan pemutar untuk lagu ${track.title}`}
                    title="Pilih lagu & Putar di Player Bar"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                  </button>
                  <a
                    href={track.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="track-spotify-btn"
                    aria-label={`Dengarkan lagu ${track.title} di Spotify (buka di tab baru)`}
                    title="Dengarkan di Spotify"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="track-info-header">
                <span className="track-genre-badge">{track.genre}</span>
                <span className="track-duration">{track.duration}</span>
              </div>

              <h3 className="track-title" title={track.title}>{track.title}</h3>
              <p className="track-desc">{track.description}</p>

              <div className="track-card-footer">
                <span className="track-year">
                  {track.releaseYear} • {track.type.toUpperCase()}
                </span>
                <a
                  href={track.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="track-listen-link"
                  aria-label={`Buka lagu ${track.title} di Spotify (buka di tab baru)`}
                >
                  <span>Spotify</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
