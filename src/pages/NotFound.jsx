import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section page-spacer">
      <div className="container empty-state">
        <span className="eyebrow">404</span>
        <h1>Page not found</h1>
        <p>The page you’re looking for doesn’t exist or has moved.</p>
        <Link className="btn btn-dark" to="/">Return home</Link>
      </div>
    </section>
  )
}
