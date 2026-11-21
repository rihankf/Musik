import React from 'react';

export default function Gigs({ gigs }) {
  return (
    <section className="gigs-section" id="tour">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span>Live Tour &amp; Acara</span>
          </div>
          <h2 className="section-title">
            JADWAL GIGS &amp; <span className="text-gradient">FESTIVAL</span>
          </h2>
          <p className="section-subtitle">
            Dapatkan pengalaman audio langsung dari lantai dansa. Berikut adalah jadwal penampilan mendatang.
          </p>
        </div>

        <div className="gigs-list">
          {gigs.map((gig) => (
            <div key={gig.id} className="gig-card">
              <div className="gig-date-box">
                <h3>{gig.date}</h3>
                <p>{gig.day}</p>
              </div>

              <div className="gig-venue-box">
                <h4>{gig.venue}</h4>
                <p>{gig.city}, {gig.country}</p>
              </div>

              <div className="gig-status-col">
                <span className={`gig-status-badge ${gig.statusClass}`}>
                  {gig.status}
                </span>
              </div>

              <div className="gig-action-col">
                <a
                  href={gig.ticketLink}
                  className="btn btn-outline btn-sm"
                  aria-label={`${gig.actionText} untuk event di ${gig.venue}, ${gig.city}`}
                >
                  <span>{gig.actionText}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6"></polyline>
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
