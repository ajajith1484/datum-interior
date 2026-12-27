import { usePageMeta } from '../hooks/index.js';
import Button from '../components/Button.jsx';
import SplitText from '../components/SplitText.jsx';

export default function NotFound() {
  usePageMeta('Page Not Found | Datum Architecture and Interior Studio', 'This page could not be found. Return to the Datum home page or browse our architecture and interior projects in Lisbon, Copenhagen and across Europe.');
  return (
    <section className="lost">
      <div className="wrap lost-in">
        <p className="t-cap c-rust">Error 404</p>
        <SplitText as="h1" className="t-display" by="character" y={100} stagger={0.05} duration={1.2} text="Off the plan." />
        <p className="t-lead pretty">This page was never drawn, or it has moved since. Let us take you somewhere that was actually built.</p>
        <div className="lost-btns"><Button to="/">Back to home</Button><Button to="/projects" variant="line">See the projects</Button></div>
      </div>
    </section>
  );
}
