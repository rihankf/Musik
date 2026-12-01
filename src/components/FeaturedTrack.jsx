import React from 'react';

export default function FeaturedTrack({ track, djData, isPlaying }) {
  if (!track) return null;

  const embedSrc = `https://open.spotify.com/embed/artist/${djData?.socialLinks?.spotifyArtistId || '1E9uB7NRJIkWwZ3Z32JigA'}?utm_source=generator&theme=0`;

  const spotifyProfileUrl = track.spotifyUrl || djData?.socialLinks?.spotify;
  const appleMusicProfileUrl = track.appleMusicUrl || djData?.socialLinks?.appleMusic;

  return (
    <section className="featured-section" id="featured">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <span>Staytune always for update music</span>
          </div>
          <h2 className="section-title">
            SPOTLIGHT: <span className="text-gradient">STREAM ON SPOTIFY</span>
          </h2>
          <p className="section-subtitle">
            Staytune {djData?.artistName || 'DJ PHILLIPS'} on Spotify & Apple Music.
          </p>
        </div>

        <div className="featured-box">
          {/* Left: Meta Info */}
          <div className="featured-meta">
            <div className="featured-badge-row">
              <span className="badge-featured">{track.isFeatured ? 'Rilisan Terbaru' : 'Lagu Terpilih'}</span>
              <span className="badge-genre">{track.genre}</span>
              <span className="badge-genre">{track.releaseYear}</span>
            </div>

            <h3 className="featured-title">{track.title}</h3>
            
            <p className="featured-desc">{track.description}</p>

            <div className="featured-stats">
              <div className="f-stat-item">
                <h4>{track.duration}</h4>
                <p>Durasi</p>
              </div>
              <div className="f-stat-item">
                <h4>{track.genre}</h4>
                <p>Genre</p>
              </div>
              <div className="f-stat-item">
                <h4>{track.releaseYear}</h4>
                <p>Tahun Rilis</p>
              </div>
            </div>

            <div className="featured-actions">
              <a
                href={spotifyProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-spotify"
                aria-label={`Buka lagu ${track.title} di Spotify (buka di tab baru)`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                </svg>
                <span>Buka di Spotify</span>
              </a>

              <a
                href={appleMusicProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-apple-music"
                aria-label={`Dengarkan ${track.title} di Apple Music (buka di tab baru)`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" fill="currentColor" />
                  <circle cx="18" cy="16" r="3" fill="currentColor" />
                </svg>
                <span>Apple Music</span>
              </a>
            </div>
          </div>

          {/* Right: Official Spotify Embed Player */}
          <div className="featured-player">
            <div className="spotify-embed-card">
              <div className="spotify-embed-header">
                <div className="spotify-brand-pill">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                  </svg>
                  <span>Official Spotify Player</span>
                </div>
                <span className={`equalizer ${isPlaying ? '' : 'paused'}`} aria-hidden="true">
                  <span className="equalizer-bar" style={{ background: '#00f2fe' }}></span>
                  <span className="equalizer-bar" style={{ background: '#00f2fe' }}></span>
                  <span className="equalizer-bar" style={{ background: '#00f2fe' }}></span>
                </span>
              </div>

              {/* Spotify iFrame */}
              <div className="spotify-iframe-wrapper">
                <iframe
                  key={embedSrc}
                  src={embedSrc}
                  width="100%"
                  height="352"
                  frameBorder="0"
                  allowFullScreen=""
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  title={`Pemutar Spotify resmi untuk ${djData?.artistName || 'DJ PHILLIPS'}`}
                ></iframe>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
