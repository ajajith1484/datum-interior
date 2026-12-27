import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { pages } from '../data/site.js';
import Button from './Button.jsx';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const close = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <>
      <header className={`nav ${open ? 'is-open' : ''}`}>
        <nav aria-label="Main navigation" className="wrap">
          <div className="nav-top">
            <Link to="/" className="brand" aria-label="Datum home">
              <img src="/images/logo-dark.svg" alt="" width="20" height="21" />
              <span>Datum</span>
            </Link>
            <div className="nav-links">
              {pages.map((p) => (
                <NavLink key={p.to} to={p.to} end className="nav-link">{p.label}</NavLink>
              ))}
            </div>
            <div className="nav-cta"><Button to="/contact">Start a project</Button></div>
            <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="drawer" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
          <div id="drawer" className="drawer" inert={!open}>
            {pages.map((p) => <Link key={p.to} to={p.to} onClick={() => setOpen(false)}>{p.label}</Link>)}
            <div className="drawer-cta"><Button to="/contact" onClick={() => setOpen(false)}>Start a project</Button></div>
          </div>
        </nav>
      </header>
      <div className="nav-spacer" />
    </>
  );
}
