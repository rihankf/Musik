import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    type: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        date: '',
        type: '',
        message: ''
      });
    }, 1200);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-card">
          <div className="section-header" style={{ marginBottom: '2.5rem' }}>
            <div className="section-tag">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <span>Booking &amp; Pertanyaan</span>
            </div>
            <h2 className="section-title">
              KIRIM PESAN / <span className="text-gradient">BOOKING INQUIRY</span>
            </h2>
            <p className="section-subtitle">
              Tertarik mengundang untuk event klub, festival, atau remix produksi? Kirim detail acara Anda di bawah ini.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate={false}>
            <div className="contact-form-grid">
              <div className="form-group">
                <label htmlFor="clientName" className="form-label">
                  Nama Lengkap / Promotor *
                </label>
                <input
                  type="text"
                  id="clientName"
                  name="name"
                  className="form-input"
                  placeholder="Contoh: Nama Lengkap…"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="clientEmail" className="form-label">
                  Alamat Email *
                </label>
                <input
                  type="email"
                  id="clientEmail"
                  name="email"
                  className="form-input"
                  placeholder="nama@email.com…"
                  autoComplete="email"
                  spellCheck={false}
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="eventDate" className="form-label">
                  Perkiraan Tanggal Acara
                </label>
                <input
                  type="date"
                  id="eventDate"
                  name="date"
                  className="form-input"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="eventType" className="form-label">
                  Tipe Acara / Kolaborasi *
                </label>
                <select
                  id="eventType"
                  name="type"
                  className="form-select"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Pilih jenis acara…</option>
                  <option value="Club Night / DJ Performance">Club Night / DJ Performance</option>
                  <option value="Music Festival Gig">Music Festival Gig</option>
                  <option value="Private / Corporate Party">Private / Corporate Party</option>
                  <option value="Remix / Music Production Project">Remix / Music Production Project</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label htmlFor="eventMessage" className="form-label">
                  Detail Pesan &amp; Lokasi Venue *
                </label>
                <textarea
                  id="eventMessage"
                  name="message"
                  className="form-textarea"
                  placeholder="Tuliskan nama venue, kota, durasi set musik yang diinginkan, dan detail lainnya…"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <button
                type="submit"
                disabled={loading}
                className="btn btn-neon"
                aria-label={loading ? "Sedang mengirim pesan…" : "Kirim pesan sekarang"}
              >
                {loading ? (
                  <>
                    <div className="equalizer" style={{ height: '14px', marginRight: '8px' }} aria-hidden="true">
                      <div className="equalizer-bar" style={{ background: '#000' }}></div>
                      <div className="equalizer-bar" style={{ background: '#000' }}></div>
                      <div className="equalizer-bar" style={{ background: '#000' }}></div>
                    </div>
                    <span>Mengirim Pesan…</span>
                  </>
                ) : (
                  <>
                    <span>Kirim Pesan Sekarang</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="22" y1="2" x2="11" y2="13"></line>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                  </>
                )}
              </button>
            </div>

            {/* Async Status Notification */}
            <div
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              {submitted && (
                <div className="form-status-msg">
                  <strong>Terima kasih!</strong> Pesan Anda berhasil dikirim. Tim manajemen kami akan segera membalas email Anda.
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
