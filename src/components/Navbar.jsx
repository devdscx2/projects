import { useState } from 'react'
import { Link } from 'react-router'
import { navLinks } from '../data/site'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="navbar on-dark">
      <nav className="container navbar__inner" aria-label="Main">
        <Link className="navbar__brand" to="/#home" onClick={close}>
          DAVID COSTA
        </Link>

        {/* Shown on small screens only */}
        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <ul id="main-menu" className={open ? 'navbar__links is-open' : 'navbar__links'}>
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to} onClick={close}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
