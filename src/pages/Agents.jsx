import { Mail, Phone, ArrowRight } from 'lucide-react'
import { agents } from '../data/agents'
import { Link } from 'react-router-dom'

export default function Agents() {
  return (
    <>
      <section className="page-hero page-hero-agents">
        <div className="page-hero-overlay"></div>
        <div className="container page-hero-content">
          <span className="eyebrow light">Our advisors</span>
          <h1>Expertise with a personal point of view.</h1>
          <p>Experienced advisors. Thoughtful guidance. One shared standard of exceptional service.</p>
        </div>
      </section>

      <section className="section">
        <div className="container agent-grid">
          {agents.map(agent => (
            <article className="agent-card" key={agent.email}>
              <div className="agent-image-wrap">
                <img src={agent.image} alt={agent.name}/>
              </div>
              <div className="agent-copy">
                <h3>{agent.name}</h3>
                <p className="agent-role">{agent.role}</p>
                <div className="agent-contact">
                  <a href={`mailto:${agent.email}`}><Mail size={15}/>{agent.email}</a>
                  <a href={`tel:${agent.phone}`}><Phone size={15}/>{agent.phone}</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section pt0">
        <div className="container team-cta">
          <div>
            <span className="eyebrow">Join the conversation</span>
            <h2>Not sure who to speak with?</h2>
            <p>Tell us what you need and we’ll connect you with the right advisor for your market and goals.</p>
          </div>
          <Link className="btn btn-dark" to="/contact">Contact Luxora <ArrowRight size={17}/></Link>
        </div>
      </section>
    </>
  )
}
