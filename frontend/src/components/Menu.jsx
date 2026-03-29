import { useEffect, useRef, useState, useMemo } from 'react';
import gsap from 'gsap';
import VanillaTilt from 'vanilla-tilt';

const categories = ['all', 'coffee', 'food', 'desserts'];

export default function Menu() {
  const [items, setItems] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const gridRef = useRef(null);

  useEffect(() => {
    fetch('/api/menu')
      .then(res => res.json())
      .then(data => {
        setItems(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch menu:', err);
        setLoading(false);
      });
  }, []);

  // Initialize tilt on menu cards after they render
  useEffect(() => {
    if (loading) return;
    const isTouch = navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const cards = gridRef.current?.querySelectorAll('.tilt-card');
    if (cards) {
      cards.forEach(card => {
        if (card.vanillaTilt) card.vanillaTilt.destroy();
      });
      VanillaTilt.init(Array.from(cards), {
        max: 12,
        speed: 400,
        glare: true,
        'max-glare': 0.25,
        scale: 1.04,
        perspective: 1000,
      });
    }

    return () => {
      cards?.forEach(card => {
        if (card.vanillaTilt) card.vanillaTilt.destroy();
      });
    };
  }, [loading, activeFilter]);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return items;
    return items.filter(item => item.category === activeFilter);
  }, [items, activeFilter]);

  const handleFilter = (cat) => {
    setActiveFilter(cat);
    // Animate cards in
    setTimeout(() => {
      const wrappers = gridRef.current?.querySelectorAll('.menu-wrapper');
      if (wrappers) {
        gsap.fromTo(wrappers, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 });
      }
    }, 10);
  };

  return (
    <section id="menu" className="menu-section">
      <div className="section-header reveal">
        <h2 className="playfair">Our Menu</h2>
        <div className="underline"></div>
      </div>

      <div className="filter-tabs reveal">
        {categories.map(cat => (
          <div
            key={cat}
            className={`filter-tab ${activeFilter === cat ? 'active' : ''}`}
            onClick={() => handleFilter(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </div>
        ))}
      </div>

      <div className="menu-grid" ref={gridRef}>
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div className="menu-wrapper" key={i}>
              <div className="menu-card">
                <div className="menu-card-top skeleton" style={{ height: 120 }}></div>
                <div className="menu-card-body">
                  <div className="skeleton" style={{ height: 20, width: '70%', marginBottom: 8 }}></div>
                  <div className="skeleton" style={{ height: 14, width: '90%', marginBottom: 16 }}></div>
                  <div className="skeleton" style={{ height: 16, width: '30%', marginLeft: 'auto' }}></div>
                </div>
              </div>
            </div>
          ))
        ) : (
          filteredItems.map(item => (
            <div className="menu-wrapper reveal" key={item._id} data-category={item.category}>
              <div className="menu-card tilt-card">
                {item.popular && (
                  <div className="popular-badge mono">Popular</div>
                )}
                <div className="menu-card-top">{item.emoji}</div>
                <div className="menu-card-body">
                  <div className="menu-card-title playfair">{item.name}</div>
                  <div className="menu-card-desc">{item.description}</div>
                  <div className="menu-card-price mono">₹{item.price}</div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
