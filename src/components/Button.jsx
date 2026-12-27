import { Link } from 'react-router-dom';

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 18 13.125 10.875M8.25 6H18v9.75z" />
    </svg>
  );
}

/** variant: dark, light or line */
export default function Button({ to, variant = 'dark', children, ...rest }) {
  return (
    <Link to={to} className={`btn btn--${variant} t-btn`} {...rest}>
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}
