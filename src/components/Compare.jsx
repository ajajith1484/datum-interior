import { useEffect, useRef, useState } from 'react';
import { clamp, prefersReducedMotion } from '../hooks/index.js';
import Img from './Img.jsx';

const sweep = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

/** Drawing on the left, photograph on the right, with a line to drag between them. */
export default function Compare({ drawing, built, drawingAlt, builtAlt, className = '' }) {
  const ref = useRef(null);
  const [pos, setPos] = useState(50);
  const touched = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.5) return;
      io.disconnect();
      const start = performance.now();
      const frame = (now) => {
        if (touched.current) return;
        const t = clamp((now - start) / 2200);
        // 50 to 18, then back to 50
        setPos(t < 0.5 ? 50 - 32 * sweep(t * 2) : 18 + 32 * sweep(t * 2 - 1));
        if (t < 1) raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    touched.current = true;
    setPos(clamp(((e.clientX - r.left) / r.width) * 100, 0, 100));
  };
  const onKeyDown = (e) => {
    const step = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key];
    const end = { Home: 0, End: 100 }[e.key];
    if (step === undefined && end === undefined) return;
    e.preventDefault();
    touched.current = true;
    setPos((p) => (end !== undefined ? end : clamp(p + step, 0, 100)));
  };

  return (
    <div
      ref={ref}
      className={`compare ${className}`}
      role="slider"
      tabIndex={0}
      aria-label="Drawing and Built comparison"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      onKeyDown={onKeyDown}
      onPointerDown={(e) => { if (e.button) return; e.currentTarget.setPointerCapture(e.pointerId); move(e); }}
      onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && move(e)}
    >
      <Img name={built} alt={builtAlt} />
      <Img name={drawing} alt={drawingAlt} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <span className="compare-tag compare-tag--l" style={{ opacity: pos > 12 ? 1 : 0 }}>Drawing</span>
      <span className="compare-tag compare-tag--r" style={{ opacity: pos < 88 ? 1 : 0 }}>Built</span>
      <div className="compare-line" style={{ left: `${pos}%` }}>
        <span className="compare-knob">
          <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M6 1 1 6l5 5M16 1l5 5-5 5M1 6h20" /></svg>
        </span>
      </div>
    </div>
  );
}
