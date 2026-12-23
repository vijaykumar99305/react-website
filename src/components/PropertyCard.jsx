import { Link } from 'react-router-dom'
import { BedDouble, Bath, Maximize2, ArrowUpRight } from 'lucide-react'

export default function PropertyCard({ property }) {
  return (
    <article className="property-card">
      <Link to={`/properties/${property.id}`} className="property-image-wrap">
        <img src={property.image} alt={property.title} className="property-image" />
        <span className="property-type">{property.type}</span>
        <span className="property-arrow"><ArrowUpRight size={18}/></span>
      </Link>
      <div className="property-card-body">
        <div className="property-heading">
          <div>
            <h3><Link to={`/properties/${property.id}`}>{property.title}</Link></h3>
            <p>{property.location}</p>
          </div>
          <strong>${(property.price / 1000000).toFixed(2)}M</strong>
        </div>
        <div className="property-meta">
          <span><BedDouble size={16}/> {property.beds} Beds</span>
          <span><Bath size={16}/> {property.baths} Baths</span>
          <span><Maximize2 size={16}/> {property.area.toLocaleString()} ft²</span>
        </div>
      </div>
    </article>
  )
}
