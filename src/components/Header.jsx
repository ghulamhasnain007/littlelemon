import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Logo from './Logo';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/#about', label: 'About', anchor: 'about' },
  { to: '/#specials', label: 'Menu', anchor: 'specials' },
  { to: '/booking', label: 'Reservations' },
  { to: '/#specials', label: 'Order Online', anchor: 'specials' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const scrollTo = (anchor) => {
    close();
    // Allow the home page to render first when navigating from another route.
    setTimeout(() => {
      const el = document.getElementById(anchor);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="bars" aria-hidden="true" />
        </button>
        <nav id="primary-nav" className={`primary-nav ${open ? 'is-open' : ''}`} aria-label="Primary">
          <ul>
            {LINKS.map((l) => (
              <li key={l.label}>
                <NavLink
                  to={l.anchor ? '/' : l.to}
                  end={l.end}
                  onClick={l.anchor ? () => scrollTo(l.anchor) : close}
                  className={({ isActive }) => (isActive && !l.anchor ? 'active' : undefined)}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
