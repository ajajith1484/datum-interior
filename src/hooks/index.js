import { useEffect, useRef, useState } from 'react';

export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Returns [ref, inView]. Turns true once, when `threshold` of the element is on screen. */
export function useInView(threshold = 0.3) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        // Elements taller than the screen can never reach a high ratio, so filling half the screen also counts.
        const fills = entry.intersectionRect.height > window.innerHeight * 0.5;
        if (entry.isIntersecting && (entry.intersectionRatio >= threshold || fills)) setInView(true);
      },
      { threshold: [0, 0.1, 0.2, threshold, 0.5, 0.75].filter((t) => t <= 1) },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, inView]);
  return [ref, inView];
}

export function useMediaQuery(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatch(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return match;
}

/**
 * Smoothed scroll progress (0 to 1) through a sticky stage. Starts when the element's
 * track reaches the top of the page and runs for `lengthVh` of scrolling.
 */
export function useScrollProgress(trackRef, onProgress, { smoothing = 6, lengthVh = 200 } = {}) {
  const callback = useRef(onProgress);
  callback.current = onProgress;
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    if (prefersReducedMotion()) {
      callback.current(1);
      return undefined;
    }
    let raf = 0;
    let visible = false;
    let last = performance.now();
    let current = null;
    let drawn = -1;
    const read = () =>
      clamp(-track.getBoundingClientRect().top / ((lengthVh / 100) * window.innerHeight));
    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = read();
      if (current === null) current = target;
      current += (target - current) * Math.min(1, dt * smoothing);
      if (Math.abs(target - current) < 0.0004) current = target;
      if (Math.abs(current - drawn) > 0.00005) {
        drawn = current;
        callback.current(current);
      }
      raf = visible ? requestAnimationFrame(frame) : 0;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(track);
    callback.current((current = read()));
    drawn = current;
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [trackRef, smoothing, lengthVh]);
}

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
