import Reveal from './Reveal.jsx';
import SplitText from './SplitText.jsx';

export default function PageHero({ label, title, intro, className = '' }) {
  return (
    <section className={`phero ${className}`}>
      <div className="wrap phero-in">
        <p className="t-cap c-muted">{label}</p>
        <div className="phero-row">
          <SplitText as="h1" className="t-h1 balance" y={80} stagger={0.07} duration={1.2} text={title} />
          <Reveal y={20} delay={0.3}><p className="t-lead pretty">{intro}</p></Reveal>
        </div>
      </div>
    </section>
  );
}
