import { usePageMeta } from '../hooks/index.js';
import LightStudy from '../sections/LightStudy.jsx';
import PlanStudy from '../sections/PlanStudy.jsx';
import { Disciplines, DrawingBuilt, Hero, Materials, Process, Recognition, SelectedWork, StudioIntro } from '../sections/HomeSections.jsx';

export default function Home() {
  usePageMeta('Datum | Architecture and interior design studio, Lisbon', 'Calm homes, hotels and workplaces shaped by light, proportion and lasting materials. Explore selected projects and start your own with Datum.');
  return (
    <>
      <Hero /><LightStudy /><StudioIntro /><SelectedWork /><PlanStudy />
      <DrawingBuilt /><Disciplines /><Process /><Materials /><Recognition />
    </>
  );
}
