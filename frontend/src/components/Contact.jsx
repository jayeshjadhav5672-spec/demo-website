import { useEffect, useRef, useState, useMemo } from 'react';
import useTilt from '../hooks/useTilt';

export default function Contact() {
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const cardRef = useRef(null);

  const tiltOptions = useMemo(() => ({
    max: 15,
    speed: 300,
    glare: true,
    'max-glare': 0.3,
    scale: 1.04,
  }), []);

  useTilt(cardRef, tiltOptions);

  useEffect(() => {
    fetch('/api/contact')
      .then(res => res.json())
      .then(data => {
        setContact(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch contact:', err);
        setLoading(false);
      });
  }, []);

  return (
    <section id="contact" className="contact-section">
      <div className="section-header reveal">
        <h2 className="playfair">Come Find Us</h2>
        <div className="underline"></div>
      </div>

      <div className="contact-card tilt-card reveal" ref={cardRef}>
        {loading ? (
          <div style={{ padding: '2rem' }}>
            <div className="skeleton" style={{ height: 28, width: '80%', margin: '0 auto 1.5rem' }}></div>
            <div className="skeleton" style={{ height: 1, width: '100%', margin: '1.5rem 0' }}></div>
            <div className="skeleton" style={{ height: 80, width: '100%', marginBottom: '1.5rem' }}></div>
            <div className="skeleton" style={{ height: 1, width: '100%', margin: '1.5rem 0' }}></div>
            <div className="skeleton" style={{ height: 48, width: '100%', marginBottom: '0.8rem' }}></div>
            <div className="skeleton" style={{ height: 48, width: '100%', marginBottom: '0.8rem' }}></div>
            <div className="skeleton" style={{ height: 48, width: '100%' }}></div>
          </div>
        ) : contact ? (
          <>
            <div className="contact-title playfair">{contact.cafeName}</div>
            <div className="contact-divider"></div>
            <div className="contact-details">
              <div className="contact-detail-row">
                <span>📍</span>
                <span>{contact.address}</span>
              </div>
              <div className="contact-detail-row">
                <span>📞</span>
                <span>{contact.phones?.join(' · ')}</span>
              </div>
              <div className="contact-detail-row">
                <span>✉️</span>
                <span>{contact.email}</span>
              </div>
              <div className="contact-detail-row">
                <span>🕐</span>
                <span>{contact.hours}</span>
              </div>
            </div>
            <div className="contact-divider"></div>
            <div className="contact-buttons">
              <a href={contact.links?.zomato || '#'} className="btn btn-zomato" target="_blank" rel="noopener noreferrer">
                Order on Zomato
              </a>
              <a href={contact.links?.swiggy || '#'} className="btn btn-swiggy" target="_blank" rel="noopener noreferrer">
                Order on Swiggy
              </a>
              <a href={contact.links?.whatsapp || '#'} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </div>
          </>
        ) : (
          <div className="contact-title playfair" style={{ opacity: 0.6 }}>
            Unable to load contact info
          </div>
        )}
      </div>
    </section>
  );
}
