import { useEffect, useState } from 'react';
import VanillaTilt from 'vanilla-tilt';

const marqueeRow1 = ['★ Amazing Coffee', '★ Best Nachos', '★ Love the Vibe', '★ Must Visit', '★ So Cozy'];
const marqueeRow2 = ['★ Great Service', '★ Best in Town', '★ Incredible Food', '★ Will Return', '★ Hidden Gem'];

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/reviews')
      .then(res => res.json())
      .then(data => {
        setReviews(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch reviews:', err);
        setLoading(false);
      });
  }, []);

  // Init tilt on review cards
  useEffect(() => {
    if (loading) return;
    const isTouch = navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const cards = document.querySelectorAll('.review-card.tilt-card');
    VanillaTilt.init(Array.from(cards), {
      max: 10,
      speed: 400,
      glare: true,
      'max-glare': 0.2,
      scale: 1.03,
      perspective: 1000,
    });

    return () => {
      cards.forEach(card => {
        if (card.vanillaTilt) card.vanillaTilt.destroy();
      });
    };
  }, [loading]);

  const renderStars = (count) => '★'.repeat(count);

  return (
    <section id="reviews" className="reviews-section">
      <div className="section-header reveal">
        <h2 className="playfair">1,860+ Reasons to Visit</h2>
        <div className="underline" style={{ backgroundColor: 'var(--latte)' }}></div>
      </div>

      <div className="giant-rating reveal">
        <div className="score playfair">4.4</div>
        <div className="stars">★★★★★</div>
        <div className="based-on mono">Based on Google Reviews</div>
      </div>

      <div className="reviews-grid">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div className="review-card reveal" key={i}>
              <div className="review-top">
                <div className="reviewer-avatar skeleton" style={{ width: 50, height: 50 }}></div>
                <div>
                  <div className="skeleton" style={{ height: 16, width: 100, marginBottom: 6 }}></div>
                  <div className="skeleton" style={{ height: 12, width: 80 }}></div>
                </div>
              </div>
              <div className="skeleton" style={{ height: 60, width: '100%', marginBottom: 16 }}></div>
              <div className="skeleton" style={{ height: 10, width: 80, marginLeft: 'auto' }}></div>
            </div>
          ))
        ) : (
          reviews.map(review => (
            <div
              className="review-card tilt-card reveal"
              key={review._id}
            >
              <div className="review-top">
                <div className="reviewer-avatar">{review.initials}</div>
                <div className="reviewer-info">
                  <div className="name">{review.name}</div>
                  <div className="stars">{renderStars(review.stars)}</div>
                </div>
              </div>
              <div className="review-body">&ldquo;{review.text}&rdquo;</div>
              <div className="review-bottom mono">&mdash; via {review.source}</div>
            </div>
          ))
        )}
      </div>

      <div className="marquee-container reveal">
        <div className="marquee-overlay"></div>

        <div className="marquee-track mono">
          {[...marqueeRow1, ...marqueeRow1].map((item, i) => (
            <span className="marquee-item" key={`r1-${i}`}>{item}</span>
          ))}
        </div>

        <div className="marquee-track reverse mono">
          {[...marqueeRow2, ...marqueeRow2].map((item, i) => (
            <span className="marquee-item" key={`r2-${i}`}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
