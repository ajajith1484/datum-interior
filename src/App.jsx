import { useLayoutEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import SmoothScroll, { scrollToTop } from './components/SmoothScroll.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import Project from './pages/Project.jsx';
import Studio from './pages/Studio.jsx';
import Services from './pages/Services.jsx';
import Contact from './pages/Contact.jsx';
import Legal from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const { pathname } = useLocation();
  useLayoutEffect(() => scrollToTop(), [pathname]);

  return (
    <div id="main">
      <SmoothScroll />
      <Nav />
      {/* The key replays entrance animations when moving between pages. */}
      <main key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Legal page="privacy" />} />
          <Route path="/terms" element={<Legal page="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
