import { Link } from 'react-router-dom';

export default function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo-light' : ''}`} aria-label="Little Lemon home">
      <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
        <ellipse cx="24" cy="26" rx="19" ry="15" fill="#F4CE14" />
        <ellipse cx="24" cy="26" rx="19" ry="15" fill="none" stroke="#495E57" strokeWidth="2" />
        <path d="M24 11v30M8 18l32 16M40 18L8 34" stroke="#495E57" strokeWidth="1.5" opacity=".45" />
        <path d="M30 9c4-5 10-5 12-3-1 5-7 7-12 3z" fill="#495E57" />
      </svg>
      <span>Little Lemon</span>
    </Link>
  );
}
