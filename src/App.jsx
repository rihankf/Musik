import React, { useState, useRef, useEffect } from 'react';
import { DJ_DATA, TRACKS_DATA } from './data/djData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedTrack from './components/FeaturedTrack';
import Discography from './components/Discography';
import About from './components/About';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import AudioBar from './components/AudioBar';
import BackToTop from './components/BackToTop';

export default function App() {
  const [activeTrack, setActiveTrack] = useState(
    TRACKS_DATA.find((t) => t.isFeatured) || TRACKS_DATA[0]
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !activeTrack?.previewUrl) return;

    if (audio.src !== activeTrack.previewUrl) {
      audio.src = activeTrack.previewUrl;
    }

    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [activeTrack, isPlaying]);

  const handlePlayTrack = (track) => {
    if (activeTrack?.id === track.id) {
      setIsPlaying((prev) => !prev);
    } else {
      setActiveTrack(track);
      setIsPlaying(Boolean(track.previewUrl));
    }
  };

  const handleTogglePlay = () => {
    if (!activeTrack?.previewUrl) return;
    setIsPlaying((prev) => !prev);
  };

  const handlePreviewInSpotlight = () => {
    const el = document.getElementById('featured');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-wrapper">
      {/* Hidden HTML5 audio element for 30s track previews */}
      <audio
        ref={audioRef}
        preload="none"
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      {/* Accessibility Skip Link */}
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>

      <Navbar
        artistName={DJ_DATA.artistName}
        spotifyUrl={DJ_DATA.socialLinks.spotify}
        logoUrl={DJ_DATA.heroLogo}
      />

      <main id="main-content">
        <Hero djData={DJ_DATA} />

        <FeaturedTrack
          track={activeTrack}
          djData={DJ_DATA}
          isPlaying={isPlaying}
        />

        <Discography
          tracks={TRACKS_DATA}
          djData={DJ_DATA}
          onSelectTrack={handlePlayTrack}
          activeTrackId={activeTrack?.id}
          isPlaying={isPlaying}
        />

        <About djData={DJ_DATA} />

        <ContactForm djData={DJ_DATA} />
      </main>

      <Footer djData={DJ_DATA} />

      <AudioBar
        activeTrack={activeTrack}
        djData={DJ_DATA}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onPreviewInSpotlight={handlePreviewInSpotlight}
      />

      <BackToTop />
    </div>
  );
}
