import { useState } from 'react';
import { disciplines, faq, scopes } from '../data/content.js';
import { usePageMeta } from '../hooks/index.js';
import Button from '../components/Button.jsx';
import Louvre from '../components/Louvre.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import SplitText from '../components/SplitText.jsx';

function Question({ q, a, initial, id }) {
  const [open, setOpen] = useState(initial);
  return (
    <div className={`faq-item ${open ? 'is-open' : ''}`}>
      <h3>
        <button type="button" className="faq-q" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <span className="t-h4">{q}</span>
          <span className="faq-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M3.75 12h16.5M12 3.75v16.5" /></svg></span>
        </button>
      </h3>
      <div id={id} className="faq-a" inert={!open}><div><p className="t-lead pretty">{a}</p></div></div>
    </div>
  );
}

export default function Services() {
  usePageMeta('Architecture and Interior Design Services | Datum Studio', 'Architecture, interiors, renovation and furniture under one roof. Compare ways to work with Datum, read common questions and start your project today.');
  return (
    <>
      <PageHero className="phero--services" label="Services" title="From the first sketch to the last chair." intro="Four disciplines under one roof, so the building, the rooms and the furniture are drawn by the same people and agree with each other." />
      <section className="wrap services">
        {disciplines.map((d, i) => (
          <div key={d.name} className="service">
            <Louvre image={d.image} alt={d.alt} sizes="(min-width: 1200px) 52vw, 100vw" />
            <Reveal y={24} delay={0.2} className="service-text">
              <p className="t-cap c-muted">0{i + 1}</p>
              <h2 className="t-h2">{d.name}</h2>
              <p className="t-lead pretty">{d.text}</p>
              <div className="service-list"><p className="t-cap c-muted">What you get</p><p>{d.list}</p></div>
            </Reveal>
          </div>
        ))}
      </section>
      <section className="ways">
        <div className="wrap"><div className="ways-in">
          <div className="ways-head">
            <div className="stack16"><p className="t-cap c-muted">Ways to work with us</p><SplitText as="h2" className="t-h2 balance" y={60} stagger={0.06} text="Start with the whole house, or with a single conversation." /></div>
            <Reveal y={24} delay={0.2} className="ways-intro"><p className="t-lead pretty">Every project starts with a conversation and a visit to the site. Pick the scope that fits today, and grow it as the project takes shape.</p><Button to="/contact">Book a first call</Button></Reveal>
          </div>
          <div className="scopes">
            {scopes.map(([time, name, text, list], i) => (
              <Reveal key={name} y={40} duration={1.1} delay={i * 0.1} className="scope">
                <div className="scope-upper">
                  <div className="scope-top t-cap"><span className="c-rust">0{i + 1}</span><span className="c-muted">{time}</span></div>
                  <h3 className="t-h3">{name}</h3><p className="pretty">{text}</p>
                </div>
                <div className="scope-lower">
                  <div className="scope-list"><span className="t-cap c-muted">Includes</span><span className="t-small">{list}</span></div>
                  <Button to="/contact" variant="line">Discuss this scope</Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div></div>
      </section>
      <section className="sec bg-sand">
        <div className="wrap grid12 grid12--faq">
          <div className="stack16"><p className="t-cap c-muted">Questions</p><SplitText as="h2" className="t-h2 balance" y={60} stagger={0.06} text="What clients usually ask first." /></div>
          <div className="faq">{faq.map(([q, a], i) => <Question key={q} q={q} a={a} id={`faq-${i}`} initial={i === 0} />)}</div>
        </div>
      </section>
    </>
  );
}
