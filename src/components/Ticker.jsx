import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks/index.js';

/** Endless row that drifts left, slows down under the cursor and can be dragged. */
export default function Ticker({ children, speed = 28, hover = 0.25, gap = 24 }) {
  const box = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const el = box.current;
    const inner = track.current;
    const still = prefersReducedMotion();
    let x = 0;
    let raf = 0;
    let last = performance.now();
    let rate = 1;
    let target = 1;
    let drag = null;
    let fling = 0;
    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      rate += (target - rate) * Math.min(1, dt * 5);
      if (!drag) {
        x -= still ? 0 : speed * rate * dt;
        x += fling * dt;
        fling *= Math.exp(-3 * dt);
      }
      const loop = inner.firstElementChild.offsetWidth + gap;
      x = ((x % loop) - loop) % loop;
      inner.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(frame); }
    });
    io.observe(el);
    const enter = () => { target = hover; };
    const leave = () => { target = 1; };
    const down = (e) => { if (e.button) return; drag = { x: e.clientX, t: performance.now() }; fling = 0; el.setPointerCapture(e.pointerId); };
    const move = (e) => {
      if (!drag) return;
      const now = performance.now();
      const dx = e.clientX - drag.x;
      x += dx;
      fling = dx / Math.max(0.008, (now - drag.t) / 1000);
      drag = { x: e.clientX, t: now };
    };
    const up = () => { if (drag && performance.now() - drag.t > 80) fling = 0; drag = null; };
    const events = { pointerenter: enter, pointerleave: leave, pointerdown: down, pointermove: move, pointerup: up, pointercancel: up };
    Object.entries(events).forEach(([k, f]) => el.addEventListener(k, f));
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      Object.entries(events).forEach(([k, f]) => el.removeEventListener(k, f));
    };
  }, [speed, hover, gap]);

  return (
    <div ref={box} className="ticker">
      <div ref={track} className="ticker-track" style={{ gap }}>
        {[0, 1, 2].map((copy) => (
          <div key={copy} className="ticker-set" style={{ gap }} aria-hidden={copy > 0 || undefined}>{children}</div>
        ))}
      </div>
    </div>
  );
}
