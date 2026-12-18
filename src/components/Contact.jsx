import { site } from '../data/site'
import Placeholder from './Placeholder'

export default function Contact() {
  return (
    <section id="contact" className="section on-dark">
      <div className="container contact">
        <div>
          <h2>Contact</h2>
          <p className="contact__invitation">
            Have a project in mind or want to get in touch? I'd be happy to hear from you.
          </p>
        </div>
        <address>
          <p>Location: {site.location}</p>
          {site.email ? (
            <a href={`mailto:${site.email}`}>{site.email}</a>
          ) : (
            <Placeholder>email address</Placeholder>
          )}
          {site.linkedin ? (
            <a href={site.linkedin}>LinkedIn</a>
          ) : (
            <Placeholder>LinkedIn profile</Placeholder>
          )}
          {site.github ? (
            <a href={site.github}>GitHub</a>
          ) : (
            <Placeholder>GitHub profile</Placeholder>
          )}
        </address>
      </div>
    </section>
  )
}
