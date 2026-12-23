import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, BedDouble, Bath, Maximize2, MapPin, Check, ArrowRight } from 'lucide-react'
import { properties } from '../data/properties'
import PropertyCard from '../components/PropertyCard'

export default function PropertyDetails() {
  const { id } = useParams()
  const property = properties.find(p => p.id === id)

  if (!property) {
    return (
      <section className="section page-spacer">
        <div className="container empty-state">
          <h2>Property not found</h2>
          <Link className="btn btn-dark" to="/properties">Back to properties</Link>
        </div>
      </section>
    )
  }

  const related = properties.filter(p => p.id !== property.id).slice(0, 3)

  return (
    <>
      <section className="property-detail-hero">
        <div className="container">
          <Link className="back-link" to="/properties"><ArrowLeft size={16}/> All properties</Link>
          <div className="detail-title-row">
            <div>
              <span className="eyebrow">{property.type}</span>
              <h1>{property.title}</h1>
              <p><MapPin size={16}/> {property.location}</p>
            </div>
            <strong className="detail-price">${property.price.toLocaleString()}</strong>
          </div>

          <div className="gallery-grid">
            <img className="gallery-main" src={property.gallery[0]} alt={property.title}/>
            <img src={property.gallery[1]} alt={`${property.title} interior`}/>
            <img src={property.gallery[2]} alt={`${property.title} detail`}/>
          </div>
        </div>
      </section>

      <section className="section detail-section">
        <div className="container detail-layout">
          <div>
            <div className="detail-meta">
              <span><BedDouble/> <strong>{property.beds}</strong><small>Bedrooms</small></span>
              <span><Bath/> <strong>{property.baths}</strong><small>Bathrooms</small></span>
              <span><Maximize2/> <strong>{property.area.toLocaleString()}</strong><small>Square feet</small></span>
            </div>

            <div className="detail-copy-block">
              <span className="eyebrow">The residence</span>
              <h2>Designed for a life without compromise.</h2>
              <p>{property.description}</p>
              <p>
                Carefully considered spaces balance elegance and livability, while generous glazing
                brings natural light deep into the home. Premium finishes, custom detailing, and a
                strong connection between interior and landscape define the residence throughout.
              </p>
            </div>

            <div className="amenities">
              <h3>Highlights & amenities</h3>
              {['Private landscaped grounds', 'Designer kitchen', 'Floor-to-ceiling glass', 'Smart home technology', 'Secure parking', 'Indoor-outdoor entertaining'].map(a => (
                <span key={a}><Check size={16}/> {a}</span>
              ))}
            </div>
          </div>

          <aside className="inquiry-card">
            <span className="eyebrow">Private viewing</span>
            <h3>Request more information</h3>
            <p>Speak with a Luxora advisor about this residence, availability, and private showings.</p>
            <form onSubmit={e => e.preventDefault()}>
              <input placeholder="Full name" />
              <input placeholder="Email address" type="email" />
              <input placeholder="Phone number" />
              <textarea placeholder="I'm interested in this property..." rows="4"></textarea>
              <button className="btn btn-dark full" type="submit">Request a viewing <ArrowRight size={16}/></button>
            </form>
          </aside>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-topline">
            <div className="section-heading">
              <span className="eyebrow">You may also like</span>
              <h2>Related residences</h2>
            </div>
          </div>
          <div className="property-grid">
            {related.map(p => <PropertyCard key={p.id} property={p}/>)}
          </div>
        </div>
      </section>
    </>
  )
}
