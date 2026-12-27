import { legal } from '../data/content.js';
import { usePageMeta } from '../hooks/index.js';

export default function Legal({ page }) {
  const { title, items, metaTitle, metaDescription } = legal[page];
  usePageMeta(metaTitle, metaDescription);
  return (
    <section className="legal">
      <div className="wrap legal-in">
        <div className="legal-head"><p className="t-cap c-muted">Last updated: 1 October 2026</p><h1 className="t-h1">{title}</h1></div>
        <div className="legal-body">
          {items.map(([heading, text]) => <div key={heading}><h2 className="t-h4">{heading}</h2><p className="t-lead pretty">{text}</p></div>)}
        </div>
      </div>
    </section>
  );
}
