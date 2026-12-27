import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formEndpoint, studioCopy } from '../data/site.js';
import { usePageMeta } from '../hooks/index.js';
import Louvre from '../components/Louvre.jsx';
import Reveal from '../components/Reveal.jsx';
import SplitText from '../components/SplitText.jsx';

const fields = [
  { name: 'Name', required: true, placeholder: 'Your full name', autoComplete: 'name' },
  { name: 'Email', type: 'email', required: true, placeholder: 'you@email.com', autoComplete: 'email' },
  { name: 'Phone', type: 'tel', placeholder: '+44 20 0000 0000', autoComplete: 'tel' },
  { name: 'Project location', placeholder: 'City and country' },
  { name: 'Project type', options: ['New house', 'Renovation', 'Interior', 'Hospitality', 'Workplace', 'Something else'] },
  { name: 'Budget', options: ['Not sure yet', 'Under 250k', '250k to 750k', '750k to 2m', 'Above 2m'] },
  { name: 'Timeline', options: ['As soon as possible', 'Within six months', 'Within a year', 'Just exploring'] },
  { name: 'Message', required: true, area: true, placeholder: 'Tell us about the site, the people and what you hope for' },
];
const labels = {
  incomplete: 'Please fill in the required fields', idle: 'Send enquiry', sending: 'Sending',
  success: 'Thank you, we will reply within two days', error: 'Something went wrong, please try again', offline: 'This form is not connected yet',
};

function Form() {
  const [valid, setValid] = useState(false);
  const [status, setStatus] = useState('idle');
  const state = status === 'idle' && !valid ? 'incomplete' : status;

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!formEndpoint) { setStatus('offline'); return; }
    setStatus('sending');
    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <Reveal as="form" y={30} duration={1.1} delay={0.15} threshold={0.1} className="form" onSubmit={submit} onInput={(e) => { setValid(e.currentTarget.checkValidity()); setStatus('idle'); }}>
      <h2 className="t-h4">Project enquiry</h2>
      <div className="fields">
        {fields.map(({ name, options, area, required, ...rest }) => (
          <label key={name} className={area ? 'field field--wide' : 'field'}>
            <span className="t-cap">{name}{required ? ' *' : ''}</span>
            {options ? <select name={name}>{options.map((o) => <option key={o}>{o}</option>)}</select>
              : area ? <textarea name={name} required={required} {...rest} />
                : <input name={name} type="text" required={required} {...rest} />}
          </label>
        ))}
      </div>
      <div className="form-foot">
        <button type="submit" className={`submit submit--${state} t-btn`} disabled={state !== 'idle' && state !== 'error'} aria-live="polite">{labels[state]}</button>
        <p className="t-small c-muted">We only use your details to reply to you. Read our <Link to="/privacy" className="ulink">privacy policy</Link>.</p>
      </div>
    </Reveal>
  );
}

export default function Contact() {
  usePageMeta('Start an Architecture or Interior Project | Datum Studio', 'Tell Datum about your site, shell or sketch. Send a project enquiry, call our Lisbon studio or visit us in Copenhagen. We reply within two working days.');
  const { email, phone, phoneHref } = studioCopy;
  return (
    <section className="contact">
      <div className="wrap contact-in">
        <div className="contact-left">
          <div className="contact-head">
            <p className="t-cap c-muted">Start a project</p>
            <SplitText as="h1" className="t-h2 balance" y={80} stagger={0.07} duration={1.2} text="Tell us about your site, a shell or a sketch." />
            <Reveal y={20} delay={0.3}><p className="t-lead pretty">We reply within two working days. The first conversation is free, and there is no wrong place to start: a plot, an old building or a single room.</p></Reveal>
          </div>
          <div className="rows">
            <a href={`mailto:${email}`}><span className="k">Email</span><span className="v">{email}</span></a>
            <a href={phoneHref}><span className="k">Phone</span><span className="v">{phone}</span></a>
            <div><span className="k">Lisbon</span><span className="v">Rua das Flores 28, 1200-195 Lisbon</span></div>
            <div><span className="k">Copenhagen</span><span className="v">Bredgade 36, 1260 Copenhagen</span></div>
            <div><span className="k">Hours</span><span className="v">Monday to Friday, 9:00 to 18:00</span></div>
          </div>
          <figure>
            <Louvre image="studio-lisbon" alt="The Datum studio in Lisbon, a limewashed room with a long timber table" sizes="(min-width: 1200px) 40vw, 100vw" />
            <figcaption className="t-cap c-muted">Our Lisbon studio on Rua das Flores. Visits by appointment.</figcaption>
          </figure>
        </div>
        <Form />
      </div>
    </section>
  );
}
