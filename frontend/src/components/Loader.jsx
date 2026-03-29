import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    gsap.to(textRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      ease: 'power2.out',
    });

    gsap.to(loaderRef.current, {
      opacity: 0,
      duration: 0.8,
      delay: 1.8,
      ease: 'power2.inOut',
      onComplete: () => {
        if (loaderRef.current) {
          loaderRef.current.style.display = 'none';
        }
        if (onComplete) onComplete();
      },
    });
  }, [onComplete]);

  return (
    <div className="loader" ref={loaderRef}>
      <div className="loader-text playfair" ref={textRef}>
        Snickerdoodle
      </div>
    </div>
  );
}
