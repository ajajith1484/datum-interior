import { useInView } from '../hooks/index.js';
import Img from './Img.jsx';

/** An image that settles from a slight zoom while five paper-coloured slats turn open. */
export default function Louvre({ image, alt, className = '', sizes, eager }) {
  const [ref, inView] = useInView(0.35);
  return (
    <div ref={ref} className={`louvre ${inView ? 'is-in' : ''} ${className}`}>
      <Img name={image} alt={alt} sizes={sizes} eager={eager} className="louvre-img" />
      <div className="louvre-slats" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ '--i': i }} />)}
      </div>
    </div>
  );
}
