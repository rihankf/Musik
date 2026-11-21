/**
 * ====================================================================
 * DJ & MUSIC PORTFOLIO CONFIGURATION DATA (REACT ES MODULE)
 * ====================================================================
 */

export const DJ_DATA = {
  artistName: "DJ IHAN",
  realName: "Rihan Khalifah Firdaus",
  tagline: "Electronic Music Producer & Live DJ",
  subTagline: "Melodic Bass • Future House • Cyberpunk Rave",
  shortBio: "Memadukan harmonisasi melodi emosional dengan dentuman bass berenergi tinggi. Akses dan dengarkan seluruh karya musik asli, remix, dan set kompilasi eksklusif langsung melalui link Spotify.",
  fullBio: `Memulai perjalanan produksi musik sejak 2018, DJ IHANS telah mencuri perhatian skena electronic music dengan gaya khas yang memadukan synthesizers futuristik, bassline bertenaga, dan nuansa melodik sinematik.

Karya-karyanya sering diputar di panggung festival besar, klub malam bergengsi, dan didengarkan oleh puluhan ribu penikmat musik di Spotify setiap bulannya. Melalui rilisan independen maupun kolaborasi dengan vokalis internasional, misi utama DJ IHAN adalah menghadirkan pengalaman audio visual yang tak terlupakan bagi setiap pendengar.`,

  stats: [
    { label: "Monthly Listeners", value: "128K+" },
    { label: "Total Streams", value: "3.5M+" },
    { label: "Live Performances", value: "85+" },
    { label: "Countries Reached", value: "40+" }
  ],

  socialLinks: {
    spotify: "https://open.spotify.com/artist/4Z8W4fKeB5YxbusRsdQVPb", // Ganti dengan link Spotify Artist Anda
    instagram: "https://instagram.com/djaero_official",
    youtube: "https://youtube.com/@djaero",
    soundcloud: "https://soundcloud.com/djaero",
    tiktok: "https://tiktok.com/@djaero_music",
    appleMusic: "https://music.apple.com/artist/djaero"
  },

  contact: {
    email: "booking@djaero-music.com",
    management: "Nexus Artist Management",
    location: "Jakarta / Bali, Indonesia"
  }
};

export const TRACKS_DATA = [
  {
    id: 1,
    title: "Neon Horizon",
    type: "original",
    genre: "Melodic Bass",
    duration: "3:42",
    releaseYear: "2024",
    bpm: "150 BPM",
    key: "F# Minor",
    isFeatured: true,
    coverArt: "/assets/covers/cover-1.svg",
    spotifyEmbedId: "3AJwUDP919kvQ9QcozQPxg",
    spotifyUrl: "https://open.spotify.com/track/3AJwUDP919kvQ9QcozQPxg",
    description: "Rilisan utama dengan harmoni synth berlapis dan drop melodi bass sinematik."
  },
  {
    id: 2,
    title: "Midnight Tokyo (VIP Mix)",
    type: "remix",
    genre: "Future House",
    duration: "3:18",
    releaseYear: "2024",
    bpm: "126 BPM",
    key: "A Minor",
    isFeatured: false,
    coverArt: "/assets/covers/cover-2.svg",
    spotifyEmbedId: "0VjIjW4GlULA732mUmzJbY",
    spotifyUrl: "https://open.spotify.com/track/0VjIjW4GlULA732mUmzJbY",
    description: "Remix klub berenergi tinggi yang memadukan groove bassline 126 BPM dan vokal catchy."
  },
  {
    id: 3,
    title: "Cyber Pulse",
    type: "original",
    genre: "Cyberpunk Electro",
    duration: "4:05",
    releaseYear: "2024",
    bpm: "132 BPM",
    key: "D Minor",
    isFeatured: false,
    coverArt: "/assets/covers/cover-3.svg",
    spotifyEmbedId: "7ouMYWpwJ422jRcDASZB7P",
    spotifyUrl: "https://open.spotify.com/track/7ouMYWpwJ422jRcDASZB7P",
    description: "Aransemen futuristik bernuansa synthwave darkwave dengan beat agresif."
  },
  {
    id: 4,
    title: "Echoes of Silence (Club Edit)",
    type: "remix",
    genre: "Progressive Trance",
    duration: "4:40",
    releaseYear: "2023",
    bpm: "138 BPM",
    key: "G Minor",
    isFeatured: false,
    coverArt: "/assets/covers/cover-4.svg",
    spotifyEmbedId: "4cOdK2wGLETKBW3PvgPWqT",
    spotifyUrl: "https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT",
    description: "Anthem festival dengan build-up epik dan ledakan euforia di drop utama."
  },
  {
    id: 5,
    title: "Solar Flare",
    type: "original",
    genre: "Drum & Bass",
    duration: "3:25",
    releaseYear: "2023",
    bpm: "174 BPM",
    key: "E Minor",
    isFeatured: false,
    coverArt: "/assets/covers/cover-5.svg",
    spotifyEmbedId: "2XU0oxnq2qxCpomAAuSp8K",
    spotifyUrl: "https://open.spotify.com/track/2XU0oxnq2qxCpomAAuSp8K",
    description: "174 BPM liquid drum & bass dengan melodi piano organik dan bass reese bergetar."
  },
  {
    id: 6,
    title: "Electric Dreams (Live Set 2024)",
    type: "liveset",
    genre: "DJ Mix Compilation",
    duration: "58:30",
    releaseYear: "2024",
    bpm: "128-150 BPM",
    key: "Mixed",
    isFeatured: false,
    coverArt: "/assets/covers/cover-6.svg",
    spotifyEmbedId: "11dFghVXANMlKmJXsNCbNl",
    spotifyUrl: "https://open.spotify.com/playlist/37i9dQZF1DX4dyzvuaRJ0n",
    description: "Kompilasi set penampilan langsung berdurasi 1 jam yang dimainkan di festival musim panas."
  }
];

export const GIGS_DATA = [
  {
    id: 1,
    date: "14 DEC 2024",
    day: "SATURDAY",
    venue: "Atlas Beach Club",
    city: "Bali",
    country: "Indonesia",
    status: "Upcoming",
    statusClass: "status-upcoming",
    actionText: "Get Tickets",
    ticketLink: "#contact"
  },
  {
    id: 2,
    date: "31 DEC 2024",
    day: "TUESDAY",
    venue: "Colosseum Club (NYE Countdown)",
    city: "Jakarta",
    country: "Indonesia",
    status: "Selling Fast",
    statusClass: "status-fast",
    actionText: "Reserve Table",
    ticketLink: "#contact"
  },
  {
    id: 3,
    date: "18 JAN 2025",
    day: "SATURDAY",
    venue: "Zouk Club",
    city: "Singapore",
    country: "Singapore",
    status: "Upcoming",
    statusClass: "status-upcoming",
    actionText: "Info & RSVP",
    ticketLink: "#contact"
  },
  {
    id: 4,
    date: "15 FEB 2025",
    day: "SATURDAY",
    venue: "Neon Lights Electronic Festival",
    city: "Bangkok",
    country: "Thailand",
    status: "Confirmed",
    statusClass: "status-confirmed",
    actionText: "Festival Passes",
    ticketLink: "#contact"
  }
];
