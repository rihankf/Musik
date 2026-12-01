import React, { useState } from 'react';

export default function Discography({ tracks, djData, onSelectTrack, activeTrackId, isPlaying }) {
  const [filter, setFilter] = useState('all');

  const filteredTracks = filter === 'all'
    ? tracks
    : tracks.filter((t) => t.category === filter);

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
            <span>Stream The Collection</span>
          </div>
          <h2 className="section-title">
            DISCOGRAPHY &amp; <span className="text-gradient">RELEASES</span>
          </h2>
          <p className="section-subtitle">
            
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="filter-tabs" role="tablist" aria-label="Filter genre rilisan lagu">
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
            className={`filter-btn ${filter === 'house' ? 'active' : ''}`}
            onClick={() => setFilter('house')}
            aria-pressed={filter === 'house'}
          >
            House
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'electronic' ? 'active' : ''}`}
            onClick={() => setFilter('electronic')}
            aria-pressed={filter === 'electronic'}
          >
            Electronic / IDM
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'dance-pop' ? 'active' : ''}`}
            onClick={() => setFilter('dance-pop')}
            aria-pressed={filter === 'dance-pop'}
          >
            Dance / Pop
          </button>
        </div>

        {/* Tracks Grid */}
        <div className="tracks-grid">
          {filteredTracks.map((track) => {
            const isCurrent = activeTrackId === track.id;
            const isTrackPlaying = isCurrent && isPlaying;

            return (
              <div
                key={track.id}
                className="track-card"
                style={{
                  borderColor: isCurrent ? 'var(--cyan-neon)' : undefined
                }}
              >
                <div className="track-cover-container">
                  <img
                    src={track.coverArt}
                    alt={`Cover artwork ${track.collectionName || track.title}`}
                    className="track-cover-img"
                    width="340"
                    height="340"
                    loading="lazy"
                    onError={(e) => {
                      if (track.fallbackCover && e.currentTarget.src !== track.fallbackCover) {
                        e.currentTarget.src = track.fallbackCover;
                      }
                    }}
                  />

                  {isTrackPlaying && (
                    <span className="track-playing-badge" aria-label="Sedang diputar">
                      Playing Preview
                    </span>
                  )}

                  <div className="track-cover-overlay">
                    <button
                      type="button"
                      className="track-play-btn"
                      onClick={() => onSelectTrack(track)}
                      aria-label={isTrackPlaying ? `Jeda preview lagu ${track.title}` : `Putar preview audio 30 detik lagu ${track.title}`}
                      title={isTrackPlaying ? 'Jeda Preview' : 'Putar Preview 30 Detik'}
                    >
                      {isTrackPlaying ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <rect x="6" y="4" width="4" height="16" rx="1"></rect>
                          <rect x="14" y="4" width="4" height="16" rx="1"></rect>
                        </svg>
                      ) : (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                      )}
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
                    <a
                      href={track.appleMusicUrl || djData?.socialLinks?.appleMusic}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="track-apple-btn"
                      aria-label={`Dengarkan lagu ${track.title} di Apple Music (buka di tab baru)`}
                      title="Dengarkan di Apple Music"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 18V5l12-2v13" />
                        <circle cx="6" cy="18" r="3" fill="currentColor" />
                        <circle cx="18" cy="16" r="3" fill="currentColor" />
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
                    {track.releaseYear} • Single
                  </span>
                  <div className="track-links-group">
                    <a
                      href={track.spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="track-listen-link"
                      aria-label={`Buka lagu ${track.title} di Spotify (buka di tab baru)`}
                    >
                      <span>Spotify</span>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                      </svg>
                    </a>
                    <a
                      href={track.appleMusicUrl || djData?.socialLinks?.appleMusic}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="track-listen-link apple"
                      aria-label={`Buka lagu ${track.title} di Apple Music (buka di tab baru)`}
                    >
                      <span>Apple Music</span>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
