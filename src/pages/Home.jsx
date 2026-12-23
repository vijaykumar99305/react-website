import { Link } from 'react-router-dom'
import { ArrowRight, Search, MapPin, Home as HomeIcon, DollarSign, ShieldCheck, Sparkles, Handshake } from 'lucide-react'
import { properties } from '../data/properties'
import PropertyCard from '../components/PropertyCard'
import SectionHeading from '../components/SectionHeading'

export default function Home() {
  const featured = properties.filter(p => p.featured)

  return (
    <>
      <section className="hero">
        <img
          src="https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=2000&q=88"
          alt="Luxury modern home"
          className="hero-bg"
        />
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <span className="eyebrow light">Curated luxury real estate</span>
          <h1>Exceptional homes.<br/><em>Extraordinary lives.</em></h1>
          <p>
            Discover remarkable residences in the world’s most desirable locations,
            represented with discretion, expertise, and uncompromising care.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-light" to="/properties">
              Explore properties <ArrowRight size={17}/>
            </Link>
            <Link className="btn btn-ghost-light" to="/contact">
              Private consultation
            </Link>
          </div>
        </div>

        <div className="container hero-search-wrap">
          <div className="hero-search">
            <div className="search-field">
              <MapPin size={19}/>
              <div><small>Location</small><strong>Any location</strong></div>
            </div>
            <div className="search-field">
              <HomeIcon size={19}/>
              <div><small>Property type</small><strong>All properties</strong></div>
            </div>
            <div className="search-field">
              <DollarSign size={19}/>
              <div><small>Price range</small><strong>$1M — $10M+</strong></div>
            </div>
            <Link to="/properties" className="search-button"><Search size={20}/> Search</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-topline">
            <SectionHeading
              eyebrow="Featured portfolio"
              title="Residences of distinction"
              text="A handpicked selection of exceptional homes in coveted destinations."
            />
            <Link to="/properties" className="text-link">View all properties <ArrowRight size={16}/></Link>
          </div>

          <div className="property-grid">
            {featured.map(property => <PropertyCard key={property.id} property={property} />)}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container split-section">
          <div className="split-image">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
              alt="Elegant luxury interior"
            />
            <div className="image-stat">
              <strong>18+</strong>
              <span>Years of trusted advisory</span>
            </div>
          </div>
          <div className="split-copy">
            <span className="eyebrow light">A higher standard</span>
            <h2>Real estate, elevated to an art.</h2>
            <p>
              We combine deep market intelligence, global reach, and highly personal
              service to create a real estate experience built around your ambitions.
            </p>
            <div className="feature-list">
              <div><ShieldCheck/><span><strong>Private & discreet</strong><small>Confidential representation at every stage.</small></span></div>
              <div><Sparkles/><span><strong>Curated opportunities</strong><small>On-market and select private listings.</small></span></div>
              <div><Handshake/><span><strong>Personal advisory</strong><small>Dedicated guidance from search to closing.</small></span></div>
            </div>
            <Link className="btn btn-outline-light" to="/about">Discover our approach <ArrowRight size={17}/></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container stats-grid">
          <div><strong>$2.4B+</strong><span>Closed sales volume</span></div>
          <div><strong>680+</strong><span>Luxury transactions</span></div>
          <div><strong>14</strong><span>Global markets</span></div>
          <div><strong>96%</strong><span>Client referral rate</span></div>
        </div>
      </section>

      <section className="section pt0">
        <div className="container editorial-banner">
          <img
            src="https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1800&q=85"
            alt="Luxury home pool"
          />
          <div className="editorial-overlay"></div>
          <div className="editorial-copy">
            <span className="eyebrow light">Private client service</span>
            <h2>Looking for something exceptional?</h2>
            <p>Tell us what you’re searching for. We’ll curate opportunities around your exact brief.</p>
            <Link className="btn btn-light" to="/contact">Speak with an advisor <ArrowRight size={17}/></Link>
          </div>
        </div>
      </section>
    </>
  )
}
