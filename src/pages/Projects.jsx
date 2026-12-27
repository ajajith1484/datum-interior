import { Link } from 'react-router-dom';
import { projects } from '../data/content.js';
import { usePageMeta } from '../hooks/index.js';
import IndexRow from '../components/IndexRow.jsx';
import Louvre from '../components/Louvre.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import SplitText from '../components/SplitText.jsx';

export default function Projects() {
  usePageMeta('Architecture and Interior Design Projects | Datum Studio', 'Explore eight built homes, hotels, workplaces and public spaces by Datum, an architecture and interior studio in Lisbon and Copenhagen. See every project.');
  return (
    <>
      <PageHero label="Projects" title="Built work, 2019 to 2025." intro="Eight projects across homes, hotels, workplaces and public spaces. Each one began with a visit, a sketch and a long conversation about light." />
      <section className="pgrid wrap">
        {projects.map((p, i) => (
          <Reveal key={p.slug} y={40} duration={1.1} threshold={0.1}>
            <Link to={`/projects/${p.slug}`} className="pcard">
              <Louvre image={`${p.slug}-cover`} alt={p.alts.cover} eager={i < 2} sizes="(min-width: 810px) 50vw, 100vw" />
              <div>
                <div className="pcard-meta t-cap"><span><i>{p.index}</i>{p.typology}</span><span className="c-muted">{p.location}<b>{p.year}</b></span></div>
                <h2 className="t-h3">{p.name}</h2>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>
      <section className="bg-dark pindex">
        <div className="wrap pindex-in">
          <div className="pindex-head">
            <p className="t-cap c-dmut">Full index</p>
            <SplitText as="h2" className="t-h2 balance" y={60} stagger={0.06} text="Every project, at a glance." />
          </div>
          <div className="irows">{projects.map((p) => <IndexRow key={p.slug} project={p} duration={0.9} />)}</div>
        </div>
      </section>
    </>
  );
}
