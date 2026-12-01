import React, { useState } from 'react';

export default function ContactForm({ djData }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    type: '',
    message: ''
  });
  const [submittedUrl, setSubmittedUrl] = useState('');

  const whatsappNumber = djData?.contact?.whatsapp || '6281388008334';
  const artistName = djData?.artistName || 'DJ PHILLIPS';

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = [
      `Halo ${artistName}, saya ingin menghubungi terkait booking / kolaborasi:`,
      '',
      `*Nama / Promotor:* ${formData.name}`,
      `*Email:* ${formData.email}`,
      `*Perkiraan Tanggal Acara:* ${formData.date || '-'}`,
      `*Tipe Acara / Kolaborasi:* ${formData.type}`,
      `*Detail Pesan & Venue:* ${formData.message}`
    ].join('\n');

    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    setSubmittedUrl(waUrl);

    window.open(waUrl, '_blank', 'noopener,noreferrer');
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
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
              <span>Booking &amp; WhatsApp Direct</span>
            </div>
            <h2 className="section-title">
              KIRIM PESAN / <span className="text-gradient">BOOKING VIA WHATSAPP</span>
            </h2>
            <p className="section-subtitle">
              Tertarik mengundang {artistName} untuk event klub, festival, atau remix produksi? Isi detail acara di bawah untuk langsung terhubung ke WhatsApp kami.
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
                  <option value="Music Festival">Music Festival</option>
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
                className="btn btn-spotify"
                aria-label="Kirim pesan sekarang melalui WhatsApp (buka di tab baru)"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.125 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.453 1.344-2.016 1.422-.516.078-1.172.109-1.906-.125-.453-.141-1.031-.328-1.766-.656-3.109-1.344-5.141-4.5-5.297-4.703-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.625-.391.828-.391.203 0 .406.016.594.016.188 0 .453-.078.703.531.266.625.891 2.172.969 2.328.078.156.125.344.031.547-.109.203-.156.344-.313.531-.156.188-.328.422-.469.563-.156.156-.328.328-.141.656.188.328.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.625 1.609.328.156.516.125.703-.094.188-.219.813-.953 1.031-1.281.219-.328.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
                </svg>
                <span>Kirim Pesan Sekarang</span>
              </button>
            </div>

            {/* Async Status & Fallback Button */}
            <div
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              {submittedUrl && (
                <div className="form-status-msg">
                  <p style={{ marginBottom: '0.75rem' }}>
                    <strong>WhatsApp siap dibuka!</strong> Jika jendela chat WhatsApp tidak terbuka otomatis, klik tombol di bawah ini:
                  </p>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    Buka WhatsApp Secara Manual
                  </a>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
