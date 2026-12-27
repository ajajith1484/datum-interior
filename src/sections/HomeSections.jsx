import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { awards, disciplines, materials, projects, stages } from '../data/content.js';
import { prefersReducedMotion, useInView } from '../hooks/index.js';
import Button from '../components/Button.jsx';
import Compare from '../components/Compare.jsx';
import Img from '../components/Img.jsx';
import IndexRow from '../components/IndexRow.jsx';
import Louvre from '../components/Louvre.jsx';
import Reveal from '../components/Reveal.jsx';
import SplitText from '../components/SplitText.jsx';
import Ticker from '../components/Ticker.jsx';
import ProcessVisual from './ProcessVisual.jsx';

export function Hero() {
  const image = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    // The picture scrolls at 80% of the page speed.
    const onScroll = () => { image.current.style.transform = `translateY(${Math.min(window.scrollY, 1200) * 0.2}px)`; };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <section className="hero">
      <div className="hero-img" ref={image}><Img eager fetchPriority="high" name="hero" alt="Low limewash and travertine house with a deep flat roof and an old olive tree among dry grasses at golden hour" /></div>
      <div className="hero-scrim" />
      <div className="hero-in">
        <div className="hero-meta t-cap load" style={{ '--d': '.9s' }}>
          <p>Architecture and interiors</p><p>Lisbon and Copenhagen, since 2012</p><p>Selected work, 2016 to 2026</p>
        </div>
        <div className="hero-head">
          <h1 className="sr-only">Quiet rooms, lasting light.</h1>
          <div className="hero-one">
            <p className="hero-intro load" style={{ '--d': '1s' }}>An architecture and interior studio shaping homes, hotels and places to work, with a slow and material first approach.</p>
            <div className="hero-clip" aria-hidden="true"><p className="t-display hero-line" style={{ '--d': '.35s' }}>Quiet rooms</p></div>
          </div>
          <div className="hero-two">
            <div className="hero-clip hero-clip--two" aria-hidden="true"><p className="t-display hero-line" style={{ '--d': '.5s' }}>lasting light.</p></div>
            <div className="hero-cta load" style={{ '--d': '1.1s' }}><Button to="/projects" variant="light">Explore the work</Button></div>
          </div>
          <div className="hero-bar t-cap load" style={{ '--d': '1.2s' }}>
            <p>Scroll to explore</p><p>Featured: Casa Alba Residence, Comporta, 2025</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const Stat = ({ value, children }) => (
  <div className="stat">
    <p className="stat-cap">{children}</p>
    <div className="stat-num"><SplitText className="t-stat" by="character" y={130} stagger={0.06} duration={1.2} delay={0.1} threshold={0.5} text={value} /></div>
  </div>
);

export function StudioIntro() {
  return (
    <section className="sec bg-paper">
      <div className="wrap intro">
        <div className="intro-head">
          <p className="t-cap c-muted">About the studio</p>
          <SplitText className="t-h3 pretty" by="word" y={10} blur={8} stagger={0.025} duration={0.9} text="We design homes, hotels and workplaces around light, proportion and the way people really live. Every project starts as a line on paper and ends as a place that feels calm, honest and built to last." />
        </div>
        <div className="intro-row">
          <div className="intro-img"><Louvre image="studio-intro" sizes="(min-width: 1200px) 42vw, 100vw" alt="Limewash wall and pale oak floor with a linen armchair and a travertine side table in soft morning light" /></div>
          <div className="stats">
            <Stat value="14">Years shaping homes, hotels and places of work</Stat>
            <Stat value="160+">Projects completed across nine countries</Stat>
            <Stat value="38">Architects, interior designers and makers in two studios</Stat>
            <div className="stat stat--dark bg-dark">
              <p className="t-lead pretty">Design is not only what you see. It is how a room feels at seven in the morning and again at midnight.</p>
              <Link to="/studio" className="t-btn ulink">Meet the studio</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SelectedWork() {
  const p = projects[0];
  return (
    <section className="sec bg-dark work">
      <div className="wrap work-in">
        <Reveal y={12} className="work-meta t-cap">
          <h2>Selected work</h2>
          <p className="c-dmut">Houses, hotels and workplaces, 2019 to 2025</p>
          <p><Link to="/projects" className="ulink">Full index of 8 projects</Link></p>
        </Reveal>
        <article className="feature">
          <Reveal y={24} delay={0.2} className="feature-intro">
            <p className="t-cap c-dmut">Featured project</p>
            <p className="t-lead pretty">{p.summary}</p>
          </Reveal>
          <SplitText className="t-name feature-name" by="character" y={60} blur={6} stagger={0.04} delay={0.25} text={p.name} />
          <div className="feature-media">
            <Louvre image={`${p.slug}-cover`} alt={p.alts.cover} sizes="(min-width: 1200px) 65vw, 100vw" />
            <Reveal y={40} delay={0.45} className="feature-card">
              <h3 className="t-h4">{p.name}</h3>
              <dl className="t-cap">
                {[['Location', p.location], ['Year', p.year], ['Typology', p.typology], ['Area', p.area]].map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <Button to={`/projects/${p.slug}`}>View project</Button>
            </Reveal>
          </div>
        </article>
        <div className="work-index">
          <div className="irows">{projects.slice(1, 6).map((x) => <IndexRow key={x.slug} project={x} />)}</div>
          <div className="work-foot">
            <Button to="/projects" variant="light">See the full index</Button>
            <p className="t-cap c-dmut">Eight projects, from Comporta to Oslo</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DrawingBuilt() {
  return (
    <section className="sec bg-paper">
      <div className="wrap drawn">
        <div className="drawn-head">
          <div className="drawn-words">
            <div><i /><SplitText className="t-name" by="character" y={110} stagger={0.035} text="Drawn" /></div>
            <div><i className="is-rust" /><SplitText className="t-name" by="character" y={110} stagger={0.035} delay={0.15} text="then built" /></div>
          </div>
          <Reveal y={24} delay={0.2} className="drawn-text">
            <h2 className="t-cap c-muted">From drawing to built</h2>
            <p className="t-lead pretty">Every room we hand over existed first as a drawing. Slide across Linen Apartment to see how closely the finished apartment follows the section we drew on day one.</p>
          </Reveal>
        </div>
        <Reveal y={40} duration={1.2} className="drawn-slider">
          <Compare drawing="slider-drawing" built="slider-built" builtAlt="Double height living room with a pale oak stair, a tall garden window and a low linen sofa" drawingAlt="Line drawing of the same double height living room with red dimension marks" />
          <div className="drawn-cap t-cap"><p className="c-muted">Drag the line to compare</p><p>Linen Apartment, Copenhagen, 2023</p></div>
        </Reveal>
      </div>
    </section>
  );
}

export function Disciplines() {
  return (
    <section className="sec bg-sand disc">
      <div className="wrap disc-in">
        <div className="head-row">
          <SplitText as="h2" className="t-h2 balance" text="One studio, from the first line to the last chair." />
          <Reveal y={24} delay={0.2} className="head-text">
            <p className="t-cap c-muted">Disciplines</p>
            <p className="pretty">Most clients come to us for one thing and stay for the rest. Architecture, interiors, renovation and the objects inside are drawn by the same small team.</p>
          </Reveal>
        </div>
        <div className="disc-cols">
          {disciplines.map((d, i) => (
            <Reveal key={d.name} y={40} duration={1.1} delay={i * 0.1}>
              <Link to="/services" className="disc-card">
                <Louvre image={d.image} alt={d.alt} sizes="(min-width: 1200px) 25vw, 100vw" />
                <div className="disc-text">
                  <div className="disc-title"><h3 className="t-h4">{d.name}</h3><span className="t-cap c-muted">0{i + 1}</span></div>
                  <p className="t-small pretty">{d.short}</p>
                  <p className="t-cap c-muted">{d.shortList}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stage({ stage: s, index, onActive }) {
  const [ref, inView] = useInView(0.3);
  useEffect(() => {
    // A stage is active while it crosses the middle band of the screen.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) onActive(index); }, { rootMargin: '-55% 0px -44% 0px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [index, onActive, ref]);
  return (
    <div ref={ref} className={`stage-row ${inView ? 'is-in' : ''}`}>
      <div className="stage-track-line"><i /></div>
      <div className="stage-body">
        <div className="stage-top t-cap c-dmut"><span>0{index + 1}</span><span>{s.time}</span></div>
        <h3 className="t-h3">{s.name}</h3>
        <p className="c-dmut pretty">{s.text}</p>
      </div>
    </div>
  );
}

export function Process() {
  const [active, setActive] = useState(0);
  return (
    <section className="sec bg-dark process">
      <div className="wrap process-in">
        <div className="process-left"><div className="process-sticky"><ProcessVisual active={active} stages={stages} /></div></div>
        <div className="process-right">
          <div className="process-head">
            <p className="t-cap c-dmut">How we work</p>
            <SplitText as="h2" className="t-h2 balance" text="Five steps from the first visit to the day you move in." />
          </div>
          <div>{stages.map((s, i) => <Stage key={s.name} stage={s} index={i} onActive={setActive} />)}</div>
        </div>
      </div>
    </section>
  );
}

export function Materials() {
  return (
    <section className="sec bg-paper">
      <div className="wrap mats">
        <div className="head-row">
          <div className="mats-title">
            <p className="t-cap c-muted">Material library</p>
            <SplitText as="h2" className="t-h2 balance" text="Eight materials we keep coming back to." />
          </div>
          <Reveal y={24} delay={0.2}><p className="pretty">We would rather use a few honest materials well than many badly. Each one is chosen to age slowly and to look better after ten years of use.</p></Reveal>
        </div>
        <Ticker>
          {materials.map(([name, origin, spec, image, alt]) => (
            <div key={name} className="mat">
              <Img name={image} alt={alt} sizes="260px" loading="eager" />
              <div className="mat-text">
                <div><p className="t-h4">{name}</p><p className="t-cap c-muted">{origin}</p></div>
                <p className="t-small c-muted">{spec}</p>
              </div>
            </div>
          ))}
        </Ticker>
      </div>
    </section>
  );
}

export function Recognition() {
  return (
    <section className="sec bg-sand">
      <div className="wrap recog">
        <div className="quote">
          <Reveal y={24} className="quote-img"><Img name="marta-reis" sizes="320px" alt="Portrait of Marta Reis, owner of Casa Alba Residence" /></Reveal>
          <div className="quote-text">
            <SplitText className="t-h3 pretty" by="word" y={24} stagger={0.02} duration={1} text="“They listened for a long time before drawing a single line. Two years on, the house still surprises us with the way the light moves through it in the evening.”" />
            <div className="quote-by"><p>Marta Reis</p><p className="t-cap c-muted">Owner, Casa Alba Residence</p></div>
          </div>
        </div>
        <div className="awards">
          <div className="awards-head"><h2 className="t-h4">Recognition</h2><p className="t-cap c-muted">Selected awards and publications</p></div>
          <div className="awards-table">
            {awards.map(([year, award, project, category]) => (
              <div key={award} className="award">
                <p className="t-cap c-muted award-year">{year}</p>
                <p className="t-lead award-name">{award}</p>
                <div className="award-meta"><p>{project}</p><p className="t-cap c-muted">{category}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

