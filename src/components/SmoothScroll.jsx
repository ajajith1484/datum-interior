import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { prefersReducedMotion } from '../hooks/index.js';

let lenis = null;

export function scrollToTop() {
  window.scrollTo(0, 0);
  lenis?.scrollTo(0, { immediate: true, force: true });
}

export default function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    lenis = new Lenis({ duration: 2, anchors: true });
    let raf = requestAnimationFrame(function tick(time) {
      lenis?.raf(time);
      raf = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
  return null;
}
