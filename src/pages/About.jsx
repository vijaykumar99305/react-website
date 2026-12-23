import { ArrowRight, Compass, Gem, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'

export default function About() {
  return (
    <>
      <section className="page-hero page-hero-about">
        <div className="page-hero-overlay"></div>
        <div className="container page-hero-content">
          <span className="eyebrow light">About Luxora</span>
          <h1>Thoughtful representation.<br/>Exceptional outcomes.</h1>
        </div>
      </section>

      <section className="section">
        <div className="container about-intro">
          <div>
            <span className="eyebrow">Our point of view</span>
            <h2>Luxury is personal.</h2>
          </div>
          <div>
            <p className="lead">
              The best real estate experiences begin with listening. We take the time to understand
              how you live, what you value, and where you want to go next.
            </p>
            <p>
              Luxora Estates is a boutique advisory for exceptional residential real estate.
              We serve buyers, sellers, and investors with a high-touch approach grounded in trust,
              market intelligence, thoughtful strategy, and long-term relationships.
            </p>
          </div>
        </div>
      </section>

      <section className="section pt0">
        <div className="container value-grid">
          <div className="value-card">
            <Compass/>
            <h3>Insight-led</h3>
            <p>Local expertise and market intelligence guide every recommendation we make.</p>
          </div>
          <div className="value-card">
            <Gem/>
            <h3>Highly selective</h3>
            <p>We focus on distinctive homes and opportunities with genuine lifestyle value.</p>
          </div>
          <div className="value-card">
            <Users/>
            <h3>Relationship-first</h3>
            <p>Our clients receive discreet, attentive service before, during, and long after a transaction.</p>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container split-section reverse">
          <div className="split-copy">
            <span className="eyebrow light">Global perspective</span>
            <h2>Local intelligence, worldwide reach.</h2>
            <p>
              Through a trusted network of advisors, architects, attorneys, private bankers, and
              relocation specialists, we support clients across key global markets.
            </p>
            <Link className="btn btn-outline-light" to="/agents">Meet our advisors <ArrowRight size={17}/></Link>
          </div>
          <div className="split-image">
            <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85" alt="Luxury modern architecture"/>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="By the numbers"
            title="Experience that performs"
            text="A track record shaped by disciplined strategy, exceptional service, and trusted client relationships."
            align="center"
          />
          <div className="stats-grid about-stats">
            <div><strong>18+</strong><span>Years of experience</span></div>
            <div><strong>$2.4B</strong><span>Career sales volume</span></div>
            <div><strong>14</strong><span>Markets served</span></div>
            <div><strong>4.9/5</strong><span>Average client rating</span></div>
          </div>
        </div>
      </section>
    </>
  )
}
