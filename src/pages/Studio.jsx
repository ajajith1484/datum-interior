import { principles, team } from '../data/content.js';
import { usePageMeta } from '../hooks/index.js';
import Button from '../components/Button.jsx';
import Louvre from '../components/Louvre.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import SplitText from '../components/SplitText.jsx';

const offices = [
  ['Lisbon', 'Rua das Flores 28, 1200-195 Lisbon', 'Our first studio, in a former bookbinder’s workshop above Chiado, with a model room on the ground floor.', 'studio-lisbon', 'Lisbon studio with tall windows and a long model table'],
  ['Copenhagen', 'Bredgade 36, 1260 Copenhagen', 'Opened in 2019 for our Nordic projects, two minutes from the harbour and the furniture workshops we work with.', 'studio-copenhagen', 'Copenhagen studio with oak tables and samples on shelves'],
];
const Heading = ({ label, text }) => (
  <div className="stack16"><p className="t-cap c-muted">{label}</p><SplitText as="h2" className="t-h2 balance" y={60} stagger={0.06} text={text} /></div>
);

export default function Studio() {
  usePageMeta('About Our Architecture and Interior Studio | Datum', 'Meet Datum, 38 architects, interior designers and makers in Lisbon and Copenhagen. Learn how we work, what we believe and the people behind each project.');
  return (
    <>
      <PageHero className="phero--studio" label="Studio" title="A small studio for calm, lasting places." intro="Datum is 38 architects, interior designers and makers in Lisbon and Copenhagen. We take on a few projects each year and follow every one from the first visit to the day the keys change hands." />
      <Louvre className="studio-img" image="studio-table" alt="Studio table with white card models and drawings pinned to the wall" eager />
      <section className="sec">
        <div className="wrap grid12">
          <Heading label="How we think" text="Three things we hold on to." />
          <div className="blocks blocks--tight">
            {principles.map(([title, text], i) => (
              <Reveal key={title} y={30} delay={i * 0.1} className="block">
                <p className="t-cap c-muted">0{i + 1}</p><h3 className="t-h3">{title}</h3><p className="t-lead pretty">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="sec bg-sand">
        <div className="wrap people">
          <div className="people-head"><Heading label="People" text="The people who draw it." /><Button to="/contact" variant="line">Work with us</Button></div>
          <div className="team">
            {team.map(([name, role, image]) => (
              <Reveal key={name} y={30} className="person">
                <Louvre image={image} alt={`Portrait of ${name}, ${role}`} sizes="(min-width: 1200px) 33vw, (min-width: 810px) 50vw, 100vw" />
                <div className="person-text"><h3 className="t-h4">{name}</h3><p className="t-cap c-muted">{role}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap offices">
          <Heading label="Studios" text="Two rooms, one way of working." />
          <div className="offices-row">
            {offices.map(([city, address, text, image, alt]) => (
              <Reveal key={city} y={30} className="office">
                <Louvre image={image} alt={alt} sizes="(min-width: 810px) 50vw, 100vw" />
                <div className="office-text"><h3 className="t-h3">{city}</h3><p className="t-cap c-muted">{address}</p><p className="office-p pretty">{text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
