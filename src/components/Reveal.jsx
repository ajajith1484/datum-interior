import { useInView } from '../hooks/index.js';

/** Fades in and moves up by `y` pixels, once, when scrolled into view. */
export default function Reveal({
  as: Tag = 'div', y = 20, delay = 0, duration = 1, threshold = 0.2, className = '', style, children, ...rest
}) {
  const [ref, inView] = useInView(threshold);
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ '--y': `${y}px`, '--delay': `${delay}s`, '--dur': `${duration}s`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
