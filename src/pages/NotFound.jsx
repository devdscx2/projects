import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="section container">
      <h1>Page not found</h1>
      <p>This address does not match any page on the site.</p>
      <Link to="/">Go to the homepage</Link>
    </section>
  )
}
