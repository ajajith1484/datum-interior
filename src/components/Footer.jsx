import { Link } from 'react-router-dom';
import { pages, studioCopy } from '../data/site.js';
import Button from './Button.jsx';

const icons = {
  mail: <path d="m21 5.25-9 8.25-9-8.25h18v12.75c0 .41-.34.75-.75.75H3.75A.75.75 0 0 1 3 18V5.25M10.36 12l-7.13 6.54M20.77 18.54 13.64 12" />,
  phone: <path d="M15.41 13.63a.75.75 0 0 1 .71-.07l4.42 1.98c.31.13.49.45.45.78A4.5 4.5 0 0 1 16.5 20.25 12.75 12.75 0 0 1 3.75 7.5 4.5 4.5 0 0 1 7.68 3a.75.75 0 0 1 .78.45l1.98 4.43c.1.23.08.5-.06.71l-2 2.38a.75.75 0 0 0-.06.73c.78 1.59 2.42 3.21 4.01 3.98.24.11.52.09.73-.06z" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="4.5" /><circle cx="12" cy="12" r="3.75" /><circle cx="16.9" cy="7.1" r=".6" fill="currentColor" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx=".75" /><path d="M11.25 10.5v6M8.25 10.5v6M11.25 13.13a2.63 2.63 0 0 1 5.25 0v3.37" /><circle cx="8.25" cy="7.7" r=".6" fill="currentColor" /></>,
  pinterest: <path d="m12 8.25-3 12.75M6.25 14.25A7.5 7.5 0 1 1 20.25 10.5c0 4.14-3 6.75-6 6.75s-3.9-1.98-3.9-1.98" />,
};

function FooterLink({ icon, href, to, children }) {
  const external = href?.startsWith('http');
  return (
    <div className="flink">
      {icon && <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[icon]}</svg>}
      {to ? <Link to={to}>{children}</Link> : (
        <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{children}</a>
      )}
    </div>
  );
}

export default function Footer() {
  const { email, phone, phoneHref } = studioCopy;
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div className="footer-prompt">
          <div className="footer-prompt-text">
            <p className="t-cap c-dmut">Start a project</p>
            <p className="t-h2 balance">Have a site, a shell or a sketch? Let’s draw the next line together.</p>
          </div>
          <div className="footer-actions">
            <Button to="/contact" variant="light">Start a project</Button>
            <FooterLink href={`mailto:${email}`}>{email}</FooterLink>
          </div>
        </div>
        <div className="footer-cols">
          <div>
            <p className="t-cap c-dmut">Studios</p>
            <p className="footer-addr">Lisbon, Rua das Flores 28, 1200-195</p>
            <p className="footer-addr">Copenhagen, Bredgade 36, 1260</p>
          </div>
          <div>
            <p className="t-cap c-dmut">Contact</p>
            <FooterLink icon="mail" href={`mailto:${email}`}>{email}</FooterLink>
            <FooterLink icon="phone" href={phoneHref}>{phone}</FooterLink>
          </div>
          <div>
            <p className="t-cap c-dmut">Pages</p>
            {pages.map((p) => <FooterLink key={p.to} to={p.to}>{p.label}</FooterLink>)}
          </div>
          <div>
            <p className="t-cap c-dmut">Follow</p>
            <FooterLink icon="instagram" href="https://www.instagram.com/">Instagram</FooterLink>
            <FooterLink icon="linkedin" href="https://www.linkedin.com/">LinkedIn</FooterLink>
            <FooterLink icon="pinterest" href="https://www.pinterest.com/">Pinterest</FooterLink>
          </div>
        </div>
        <div className="wordmark" aria-hidden="true">
          <img src="/images/logo-light.svg" alt="" />
          <p>Datum</p>
        </div>
        <div className="footer-bottom">
          <p className="t-cap c-dmut">© 2026 Datum Studio. All rights reserved.</p>
          <div className="footer-legal">
            <FooterLink to="/privacy">Privacy Policy</FooterLink>
            <FooterLink to="/terms">Terms of Use</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
