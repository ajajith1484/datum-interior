import { useLayoutEffect, useRef } from 'react';
import { useInView } from '../hooks/index.js';

/**
 * Animates text by line, word or character. Lines are found by measuring where words wrap,
 * so the effect follows the real layout at any width.
 */
export default function SplitText({
  as: Tag = 'p', text, by = 'line', y = 50, blur = 0, fade = blur > 0, stagger = 0.08, duration = 1.1,
  delay = 0, threshold = 0.3, className = '', ...rest
}) {
  const [ref, inView] = useInView(threshold);
  const words = text.split(' ');
  const units = useRef([]);
  let charIndex = 0;

  useLayoutEffect(() => {
    if (by !== 'line') return undefined;
    const measure = () => {
      let line = -1;
      let top = null;
      units.current.forEach((el) => {
        if (!el) return;
        if (top === null || Math.abs(el.offsetTop - top) > 4) {
          line += 1;
          top = el.offsetTop;
        }
        el.style.setProperty('--i', line);
      });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [by, text]);

  return (
    <Tag
      ref={ref}
      className={`split ${fade ? 'split--fade' : ''} ${inView ? 'is-in' : ''} ${className}`}
      style={{
        '--y': `${y}px`, '--blur': `${blur}px`, '--stagger': `${stagger}s`, '--dur': `${duration}s`, '--delay': `${delay}s`,
      }}
      {...rest}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            {by === 'character' ? (
              <span className="split-word">
                {[...word].map((ch, c) => (
                  <span key={c} className="split-unit" style={{ '--i': charIndex++ }}>{ch}</span>
                ))}
              </span>
            ) : (
              <span ref={(el) => { units.current[w] = el; }} className="split-unit" style={{ '--i': by === 'word' ? w : 0 }}>
                {word}
              </span>
            )}
            {w < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </Tag>
  );
}
