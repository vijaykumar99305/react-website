import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { properties } from '../data/properties'
import PropertyCard from '../components/PropertyCard'

export default function Properties() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All')

  const filtered = useMemo(() => {
    return properties.filter(p => {
      const matchesQuery = `${p.title} ${p.location}`.toLowerCase().includes(query.toLowerCase())
      const matchesType = type === 'All' || p.type === type
      return matchesQuery && matchesType
    })
  }, [query, type])

  const types = ['All', ...new Set(properties.map(p => p.type))]

  return (
    <>
      <section className="page-hero page-hero-properties">
        <div className="page-hero-overlay"></div>
        <div className="container page-hero-content">
          <span className="eyebrow light">Our portfolio</span>
          <h1>Find your remarkable place.</h1>
          <p>Explore a refined collection of homes selected for architecture, lifestyle, and enduring value.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <div className="search-input">
              <Search size={18}/>
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search city or property..."
              />
            </div>
            <div className="filter-tabs">
              <SlidersHorizontal size={18}/>
              {types.map(t => (
                <button key={t} onClick={() => setType(t)} className={type === t ? 'active' : ''}>{t}</button>
              ))}
            </div>
          </div>

          <div className="results-line">
            <span>{filtered.length} curated residences</span>
            <span>Sort: Featured</span>
          </div>

          <div className="property-grid">
            {filtered.map(property => <PropertyCard key={property.id} property={property} />)}
          </div>

          {filtered.length === 0 && (
            <div className="empty-state">
              <h3>No properties found</h3>
              <p>Try a different location or property type.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
