import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [
  ['Home', '/'],
  ['Properties', '/properties'],
  ['About', '/about'],
  ['Agents', '/agents'],
  ['Contact', '/contact']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">L</span>
          <span>
            <strong>LUXORA</strong>
            <small>ESTATES</small>
          </span>
        </Link>

        <nav className={`main-nav ${open ? 'open' : ''}`}>
          {links.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              {label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-dark nav-cta" onClick={() => setOpen(false)}>
            Book consultation <ArrowUpRight size={16} />
          </Link>
        </nav>

        <button className="menu-btn" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
