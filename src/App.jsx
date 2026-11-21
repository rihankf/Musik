import React, { useState } from 'react';
import { DJ_DATA, TRACKS_DATA, GIGS_DATA } from './data/djData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedTrack from './components/FeaturedTrack';
import Discography from './components/Discography';
import About from './components/About';
import Gigs from './components/Gigs';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import AudioBar from './components/AudioBar';
import BackToTop from './components/BackToTop';

export default function App() {
  const [activeTrack, setActiveTrack] = useState(
    TRACKS_DATA.find((t) => t.isFeatured) || TRACKS_DATA[0]
  );

  const handleSelectTrack = (track) => {
    setActiveTrack(track);
  };

  const handlePreviewInSpotlight = () => {
    const el = document.getElementById('featured');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-wrapper">
      {/* Accessibility Skip Link */}
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>

      <Navbar
        artistName={DJ_DATA.artistName}
        spotifyUrl={DJ_DATA.socialLinks.spotify}
      />

      <main id="main-content">
        <Hero djData={DJ_DATA} />

        <FeaturedTrack track={activeTrack} />

        <Discography
          tracks={TRACKS_DATA}
          onSelectTrack={handleSelectTrack}
          activeTrackId={activeTrack?.id}
        />

        <About djData={DJ_DATA} />

        <Gigs gigs={GIGS_DATA} />

        <ContactForm />
      </main>

      <Footer djData={DJ_DATA} />

      <AudioBar
        activeTrack={activeTrack}
        onPreviewInSpotlight={handlePreviewInSpotlight}
      />

      <BackToTop />
    </div>
  );
}
