import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const isTouch = navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveCursor = (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    };

    document.addEventListener('mousemove', moveCursor);

    // Tilt card hovers
    const tiltCards = document.querySelectorAll('.tilt-card');
    const enterTilt = () => {
      cursor.style.width = '40px';
      cursor.style.height = '40px';
      cursor.style.backgroundColor = 'var(--caramel)';
    };
    const leaveTilt = () => {
      cursor.style.width = '12px';
      cursor.style.height = '12px';
      cursor.style.backgroundColor = 'var(--cream)';
    };
    tiltCards.forEach(card => {
      card.addEventListener('mouseenter', enterTilt);
      card.addEventListener('mouseleave', leaveTilt);
    });

    // Interactive elements hovers
    const interactiveEls = document.querySelectorAll('a, button, .filter-tab');
    const enterInteractive = () => {
      cursor.style.width = '24px';
      cursor.style.height = '24px';
      cursor.style.opacity = '0.5';
    };
    const leaveInteractive = () => {
      cursor.style.width = '12px';
      cursor.style.height = '12px';
      cursor.style.opacity = '1';
    };
    interactiveEls.forEach(el => {
      el.addEventListener('mouseenter', enterInteractive);
      el.addEventListener('mouseleave', leaveInteractive);
    });

    return () => {
      document.removeEventListener('mousemove', moveCursor);
      tiltCards.forEach(card => {
        card.removeEventListener('mouseenter', enterTilt);
        card.removeEventListener('mouseleave', leaveTilt);
      });
      interactiveEls.forEach(el => {
        el.removeEventListener('mouseenter', enterInteractive);
        el.removeEventListener('mouseleave', leaveInteractive);
      });
    };
  }, []);

  return <div className="custom-cursor" ref={cursorRef}></div>;
}
