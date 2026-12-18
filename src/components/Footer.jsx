import { Link } from 'react-router'
import { navLinks, site } from '../data/site'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="container footer__inner">
        <small>
          © {currentYear} {site.name}
        </small>
        <nav aria-label="Footer">
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
            {site.github && (
              <li>
                <a href={site.github}>GitHub</a>
              </li>
            )}
            {site.linkedin && (
              <li>
                <a href={site.linkedin}>LinkedIn</a>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
