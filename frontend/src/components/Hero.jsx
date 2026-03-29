import { useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import useTilt from '../hooks/useTilt';

export default function Hero({ loaderDone }) {
  const heroCardRef = useRef(null);

  const tiltOptions = useMemo(() => ({
    max: 20,
    speed: 300,
    glare: true,
    'max-glare': 0.4,
    scale: 1.06,
  }), []);

  useTilt(heroCardRef, tiltOptions);

  useEffect(() => {
    if (!loaderDone) return;

    gsap.to('.hero-title-line', {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
    });

    gsap.to('.hero-subtext', {
      y: 0,
      opacity: 0.65,
      duration: 1,
      delay: 0.8,
      ease: 'power3.out',
    });
  }, [loaderDone]);

  return (
    <section className="hero-section">
      <div className="grain-overlay"></div>
      <div className="steam-container">
        {Array.from({ length: 8 }).map((_, i) => (
          <div className="steam" key={i}></div>
        ))}
      </div>

      <div className="hero-content">
        <div className="hero-tag mono">Ambernath · 4.4★ · 1,860+ Reviews</div>
        <div className="hero-title-line playfair line-1">Where Every</div>
        <div className="hero-title-line playfair line-2">Sip Tells</div>
        <div className="hero-title-line playfair line-3">A Story.</div>
        <div className="hero-subtext">
          Handcrafted coffee &amp; artisan food in the heart of Ambernath.
        </div>
      </div>

      <div
        className="hero-card tilt-card"
        ref={heroCardRef}
      >
        <div className="rating playfair">⭐ 4.4 Rating</div>
        <div className="customers">1,860+ Happy Customers</div>
        <div className="tag mono">Ambernath&apos;s Finest Café</div>
      </div>
    </section>
  );
}
