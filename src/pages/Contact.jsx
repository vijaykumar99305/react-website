import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react'

export default function Contact() {
  return (
    <>
      <section className="contact-hero">
        <div className="container contact-grid">
          <div className="contact-copy">
            <span className="eyebrow">Private client desk</span>
            <h1>Start a conversation.</h1>
            <p>
              Whether you’re buying, selling, relocating, or simply exploring what’s next,
              our advisors are here to help.
            </p>
            <div className="contact-details">
              <div><MapPin/><span><strong>Visit</strong><small>25 Madison Avenue, New York, NY 10010</small></span></div>
              <div><Phone/><span><strong>Call</strong><small>+1 212 555 0140</small></span></div>
              <div><Mail/><span><strong>Email</strong><small>hello@luxoraestates.com</small></span></div>
              <div><Clock/><span><strong>Hours</strong><small>Mon–Fri, 9:00 AM–6:00 PM</small></span></div>
            </div>
          </div>

          <div className="contact-form-card">
            <span className="eyebrow">Tell us about your goals</span>
            <h2>How can we help?</h2>
            <form onSubmit={e => e.preventDefault()}>
              <div className="two-col">
                <input placeholder="First name"/>
                <input placeholder="Last name"/>
              </div>
              <input type="email" placeholder="Email address"/>
              <input placeholder="Phone number"/>
              <select defaultValue="">
                <option value="" disabled>I'm interested in...</option>
                <option>Buying a property</option>
                <option>Selling a property</option>
                <option>Private / off-market opportunities</option>
                <option>Investment advisory</option>
                <option>Other</option>
              </select>
              <textarea rows="5" placeholder="Tell us a little more..."></textarea>
              <button className="btn btn-dark full" type="submit">Submit inquiry <ArrowRight size={16}/></button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
