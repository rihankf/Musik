import React, { useState } from 'react';

const INITIAL_FORM_DATA = {
  name: '',
  email: '',
  date: '',
  type: '',
  message: ''
};

/**
 * Builds a mailto fallback URL with pre-filled subject and booking details.
 */
function buildMailtoUrl(targetEmail, artistName, data) {
  const subject = `[Booking / Kolaborasi] ${data.name || 'Promotor'} - ${data.type || 'Umum'}`;
  const body = [
    `Halo ${artistName}, saya ingin menghubungi terkait booking / kolaborasi:`,
    '',
    `Nama / Promotor: ${data.name || '-'}`,
    `Email: ${data.email || '-'}`,
    `Perkiraan Tanggal Acara: ${data.date || '-'}`,
    `Tipe Acara / Kolaborasi: ${data.type || '-'}`,
    `Detail Pesan & Venue:`,
    `${data.message || '-'}`
  ].join('\n');

  return `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm({ djData }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [fallbackMailtoUrl, setFallbackMailtoUrl] = useState('');

  const contactEmail = djData?.contact?.email || 'voguerecdjphillips@gmail.com';
  const web3formsAccessKey = djData?.contact?.web3formsAccessKey || 'a9560922-631a-47a9-80d3-60011da8e4fd';
  const artistName = djData?.artistName || 'DJ PHILLIPS';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setFeedbackMessage('');
    setFallbackMailtoUrl('');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: web3formsAccessKey,
          subject: `Booking / Kolaborasi Baru - ${formData.name} (${formData.type})`,
          from_name: `${artistName} Official Website`,
          replyto: formData.email,
          name: formData.name,
          email: formData.email,
          event_date: formData.date || '-',
          event_type: formData.type,
          message: formData.message,
          botcheck: Boolean(honeypot)
        })
      });

      const result = await response.json().catch(() => ({}));
      const isSuccess = response.ok && result.success === true;

      if (!isSuccess) {
        throw new Error(result.message || 'Gagal mengirim pesan melalui layanan email.');
      }

      setStatus('success');
      setFeedbackMessage('Pesan booking Anda berhasil dikirim. Kami akan segera menghubungi Anda kembali.');
      setFormData(INITIAL_FORM_DATA);
      setHoneypot('');
    } catch (err) {
      setStatus('error');
      setFallbackMailtoUrl(buildMailtoUrl(contactEmail, artistName, formData));
      const detail = err?.name === 'AbortError'
        ? 'Koneksi ke server email melebihi batas waktu.'
        : (err?.message || 'Pengiriman otomatis sedang terkendala.');
      setFeedbackMessage(`${detail} Silakan kirim langsung melalui aplikasi email Anda menggunakan tombol di bawah ini:`);
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const isSubmitting = status === 'submitting';

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-card">
          <div className="section-header" style={{ marginBottom: '2.5rem' }}>
            <div className="section-tag">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>
              <span>Booking &amp; Email Direct</span>
            </div>
            <h2 className="section-title">
              KIRIM PESAN / <span className="text-gradient">BOOKING VIA EMAIL</span>
            </h2>
            <p className="section-subtitle">
              Tertarik mengundang {artistName} untuk event klub, festival, atau remix produksi? Isi detail acara di bawah untuk mengirimkan booking langsung ke tim kami.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate={false}>
            {/* Hidden honeypot field for spam protection */}
            <input
              type="text"
              name="botcheck"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ display: 'none' }}
            />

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
                className="btn btn-neon"
                disabled={isSubmitting}
                aria-label={`Kirim pesan booking ke email ${contactEmail}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
                <span>{isSubmitting ? 'Mengirim Pesan…' : 'Kirim Pesan Sekarang'}</span>
              </button>
            </div>

            {/* Async Status & Fallback Mailto Button */}
            <div
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              {status === 'success' && (
                <div className="form-status-msg form-status-msg--success">
                  <p style={{ margin: 0 }}>
                    <strong>Pesan terkirim!</strong> {feedbackMessage}
                  </p>
                </div>
              )}

              {status === 'error' && (
                <div className="form-status-msg form-status-msg--error">
                  <p style={{ marginBottom: '0.75rem' }}>
                    <strong>Pengiriman otomatis gagal.</strong> {feedbackMessage}
                  </p>
                  <a
                    href={fallbackMailtoUrl}
                    className="btn btn-outline btn-sm"
                  >
                    Buka Aplikasi Email ({contactEmail})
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
