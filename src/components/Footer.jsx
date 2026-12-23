import { Link } from 'react-router-dom'
import { ArrowUpRight, Instagram, Linkedin, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark">L</span>
            <span><strong>LUXORA</strong><small>ESTATES</small></span>
          </Link>
          <p className="footer-copy">
            Curated residences, private opportunities, and exceptional service for discerning buyers and sellers.
          </p>
        </div>

        <div>
          <p className="footer-title">Explore</p>
          <div className="footer-links">
            <Link to="/properties">Properties</Link>
            <Link to="/about">About us</Link>
            <Link to="/agents">Our agents</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <p className="footer-title">Head Office</p>
          <p>25 Madison Avenue<br/>New York, NY 10010</p>
          <p>hello@luxoraestates.com<br/>+1 212 555 0140</p>
        </div>

        <div>
          <p className="footer-title">Follow</p>
          <div className="socials">
            <a href="#" aria-label="Instagram"><Instagram size={18}/></a>
            <a href="#" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <a href="#" aria-label="Facebook"><Facebook size={18}/></a>
            <a href="#" aria-label="Explore"><ArrowUpRight size={18}/></a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Luxora Estates. All rights reserved.</span>
        <span>Privacy · Terms · Fair Housing</span>
      </div>
    </footer>
  )
}
