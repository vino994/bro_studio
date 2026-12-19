
import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const links = [
  ['/', 'Home'],
  ['/gallery', 'Gallery'],
  ['/services', 'Services'],
  ['/about', 'About'],
  ['/contact', 'Contact']
];

export default function Navbar() {
  const [o, setO] = useState(false);

  return (
    <header className="nav">

      {/* LEFT SIDE LOGO */}
      <Link to="/" className="logo">
  <img
    src="/images/Logo1.png"
    alt="Smile Please"
    className="nav-logo"
  />
</Link>

      {/* NAVIGATION */}
      <nav className={o ? 'open' : ''} onClick={() => setO(false)}>
        {links.map(([to, l]) => (
          <NavLink key={to} to={to} end>
            {l}
          </NavLink>
        ))}

        <Link to="/contact" className="btn sm">
          Reserve now
        </Link>
      </nav>

      {/* MOBILE MENU */}
      <button
        className="burger"
        aria-label="Menu"
        onClick={() => setO(!o)}
      >
        {o ? <X /> : <Menu />}
      </button>

    </header>
  );
}
