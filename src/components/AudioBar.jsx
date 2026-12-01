import React from 'react';

export default function AudioBar({ activeTrack, djData, isPlaying, onTogglePlay, onPreviewInSpotlight }) {
  if (!activeTrack) return null;

  return (
    <aside className="audio-bar" id="audioBar" aria-label="Pemutar Audio Mini yang Melayang">
      <div className="audio-bar-track">
        <button
          type="button"
          className="audio-bar-play-btn"
          onClick={onTogglePlay}
          aria-label={isPlaying ? `Jeda preview lagu ${activeTrack.title}` : `Putar preview lagu ${activeTrack.title}`}
          title={isPlaying ? 'Jeda Preview' : 'Putar Preview 30 Detik'}
        >
          {isPlaying ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="4" width="4" height="16" rx="1"></rect>
              <rect x="14" y="4" width="4" height="16" rx="1"></rect>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="6 4 20 12 6 20 6 4"></polygon>
            </svg>
          )}
        </button>

        <div className="audio-bar-thumb">
          <img
            src={activeTrack.coverArt}
            alt={`Cover lagu ${activeTrack.title}`}
            width="48"
            height="48"
            onError={(e) => {
              if (activeTrack.fallbackCover && e.currentTarget.src !== activeTrack.fallbackCover) {
                e.currentTarget.src = activeTrack.fallbackCover;
              }
            }}
          />
        </div>

        <div className="audio-bar-info">
          <h4 title={activeTrack.title}>{activeTrack.title}</h4>
          <p>{djData?.artistName || 'DJ PHILLIPS'} • {activeTrack.genre}</p>
        </div>
      </div>

      <div className="audio-bar-center" aria-hidden="true">
        <div className={`equalizer ${isPlaying ? '' : 'paused'}`}>
          <div className="equalizer-bar" style={{ background: '#00f2fe' }}></div>
          <div className="equalizer-bar" style={{ background: '#00f2fe' }}></div>
          <div className="equalizer-bar" style={{ background: '#00f2fe' }}></div>
          <div className="equalizer-bar" style={{ background: '#00f2fe' }}></div>
          <div className="equalizer-bar" style={{ background: '#00f2fe' }}></div>
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          {isPlaying ? 'Playing Preview' : 'Ready to Play'}
        </span>
      </div>

      <div className="audio-bar-actions">
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={onPreviewInSpotlight}
          aria-label={`Buka pratinjau pemutar Spotify untuk lagu ${activeTrack.title}`}
          title="Lihat di Spotlight atas"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <polyline points="18 15 12 9 6 15"></polyline>
          </svg>
          <span>Spotlight</span>
        </button>

        <a
          href={activeTrack.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-spotify btn-sm"
          aria-label={`Putar lagu ${activeTrack.title} penuh di aplikasi Spotify (buka di tab baru)`}
          title="Putar lagu penuh di Spotify"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
          </svg>
          <span>Play di Spotify</span>
        </a>

        <a
          href={activeTrack.appleMusicUrl || djData?.socialLinks?.appleMusic}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-apple-music btn-sm"
          aria-label={`Putar lagu ${activeTrack.title} di Apple Music (buka di tab baru)`}
          title="Putar lagu di Apple Music"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" fill="currentColor" />
            <circle cx="18" cy="16" r="3" fill="currentColor" />
          </svg>
          <span>Apple Music</span>
        </a>
      </div>
    </aside>
  );
}
