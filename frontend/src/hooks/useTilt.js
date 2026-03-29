import { useEffect } from 'react';
import VanillaTilt from 'vanilla-tilt';

/**
 * Custom hook to initialize VanillaTilt on a ref.
 * Skips init on touch devices.
 * @param {React.RefObject} ref - ref to the DOM element
 * @param {Object} options - VanillaTilt options
 */
export default function useTilt(ref, options = {}) {
  useEffect(() => {
    const isTouch = navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const node = ref.current;
    if (!node) return;

    const defaultOptions = {
      max: 12,
      speed: 400,
      glare: true,
      'max-glare': 0.25,
      scale: 1.04,
      perspective: 1000,
    };

    VanillaTilt.init(node, { ...defaultOptions, ...options });

    return () => {
      if (node.vanillaTilt) {
        node.vanillaTilt.destroy();
      }
    };
  }, [ref, options]);
}
