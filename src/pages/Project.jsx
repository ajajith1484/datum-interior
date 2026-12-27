import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/content.js';
import { usePageMeta } from '../hooks/index.js';
import Button from '../components/Button.jsx';
import Compare from '../components/Compare.jsx';
import Louvre from '../components/Louvre.jsx';
import Reveal from '../components/Reveal.jsx';
import SplitText from '../components/SplitText.jsx';
import NotFound from './NotFound.jsx';

const Meta = ({ label, children }) => <div className="meta"><p className="t-cap c-muted">{label}</p><p className="t-lead">{children}</p></div>;

export default function Project() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  return index < 0 ? <NotFound /> : <ProjectPage p={projects[index]} next={projects[index + 1]} />;
}

function ProjectPage({ p, next }) {
  usePageMeta(p.metaTitle, p.metaDescription);
  const { slug, alts } = p;
  const facts = [['Client', p.client], ['Duration', p.duration], ['Team', p.team], ['Materials', p.materials], ['Photography', p.photography]];
  const story = [['The brief', p.brief], ['The approach', p.approach], ['The outcome', p.outcome]];
  return (
    <>
      <section className="case-hero">
        <div className="wrap case-head">
          <div className="case-top">
            <Link to="/projects" className="case-back">All projects</Link>
            <p className="t-cap"><span className="c-muted">{p.index}</span>{p.typology}</p>
          </div>
          <div className="phero-row">
            <SplitText as="h1" className="t-h1 balance" y={80} stagger={0.07} duration={1.2} text={p.name} />
            <Reveal y={20} delay={0.3}><p className="t-lead pretty">{p.summary}</p></Reveal>
          </div>
          <Reveal y={20} delay={0.4} className="metas">
            <Meta label="Location">{p.location}</Meta><Meta label="Year">{p.year}</Meta>
            <Meta label="Area">{p.area}</Meta><Meta label="Status">{p.status}</Meta>
          </Reveal>
        </div>
        <Louvre className="case-cover" image={`${slug}-cover`} alt={alts.cover} eager />
      </section>
      <section className="story">
        <div className="wrap story-in">
          <div><div className="story-facts">
            <p className="t-cap c-muted">Fact sheet</p>
            <dl className="rows">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div></div>
          <div className="blocks">
            {story.map(([title, text], i) => (
              <Reveal key={title} y={30} className="block">
                <p className="t-cap c-muted">0{i + 1}</p><h2 className="t-h3">{title}</h2><p className="t-lead pretty">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap gallery">
        <div className="gallery-pair">
          <Louvre image={`${slug}-1`} alt={alts.one} sizes="(min-width: 810px) 50vw, 100vw" />
          <Louvre image={`${slug}-2`} alt={alts.two} sizes="(min-width: 810px) 50vw, 100vw" />
        </div>
        <Louvre className="gallery-wide" image={`${slug}-3`} alt={alts.three} />
      </section>
      <section className="bg-sand case-compare">
        <div className="wrap case-compare-in">
          <div className="stack16">
            <p className="t-cap c-muted">From drawing to built</p>
            <SplitText as="h2" className="t-h2 balance" y={60} stagger={0.06} text="The section we drew, and the room that was built." />
          </div>
          <Compare drawing={`${slug}-drawing`} built={`${slug}-built`} drawingAlt={alts.drawing} builtAlt={alts.built} />
          <p className="t-cap c-muted">Drag the line to compare</p>
        </div>
      </section>
      <section className="next">
        <div className="wrap next-in">
          <div className="next-head">
            <p className="t-cap c-muted">{next ? 'Next project' : ''}</p>
            <Button to="/projects" variant="line">All projects</Button>
          </div>
          {next && (
            <>
              <p className="t-h1 balance"><Link to={`/projects/${next.slug}`} className="next-name">{next.name}</Link></p>
              <div className="next-row">
                <div className="next-facts">
                  <div><Meta label="Typology">{next.typology}</Meta><Meta label="Location">{next.location}</Meta><Meta label="Year">{next.year}</Meta></div>
                  <Button to={`/projects/${next.slug}`}>View project</Button>
                </div>
                <Louvre image={`${next.slug}-cover`} alt={next.alts.cover} sizes="(min-width: 1200px) 65vw, 100vw" />
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
