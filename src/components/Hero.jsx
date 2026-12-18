import { Link } from 'react-router'
import { site } from '../data/site'
import { asset } from '../utils/asset'
import Placeholder from './Placeholder'

const disciplines = [
  'Engineering',
  'Materials science',
  'Research',
  'Data analysis',
  'Software development',
]

export default function Hero() {
  return (
    <section id="home" className="hero on-dark">
      <div className="container">
        <h1>Building solutions through engineering and technology.</h1>
        <p className="hero__subtitle">
          A collection of research, engineering and software projects I've worked on.
        </p>

        <div className="hero__actions">
          <Link className="button button--primary" to="/#projects">
            View Projects
          </Link>
          {site.cv ? (
            <a className="button button--outline" href={asset(site.cv)} download>
              Download CV
            </a>
          ) : (
            <Placeholder>CV file for the Download CV button</Placeholder>
          )}
        </div>

        <div className="hero__footer">
          <p>
            I'm an interdisciplinary professional interested in understanding complex problems and
            building practical solutions through engineering, research and technology.
          </p>
          <ul aria-label="Disciplines">
            {disciplines.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
