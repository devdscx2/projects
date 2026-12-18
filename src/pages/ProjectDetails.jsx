import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import Placeholder from '../components/Placeholder'
import { projects } from '../data/projects'
import { site } from '../data/site'
import { asset } from '../utils/asset'
import NotFound from './NotFound'

// Shows a paragraph or a list. If the content is missing, shows a placeholder
// while building, and hides the section once showPlaceholders is false.
function DetailSection({ title, content }) {
  const isEmpty = !content || content.length === 0
  if (isEmpty && !site.showPlaceholders) return null

  let body
  if (isEmpty) {
    body = <Placeholder>{title.toLowerCase()}</Placeholder>
  } else if (Array.isArray(content)) {
    body = <ul>{content.map((item) => <li key={item}>{item}</li>)}</ul>
  } else {
    body = <p>{content}</p>
  }

  return (
    <section className="detail-section">
      <h2>{title}</h2>
      <div className="detail-section__body">{body}</div>
    </section>
  )
}

// One page serves every project. The slug in the address selects which one.
export default function ProjectDetails() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  // Update the browser tab, then restore it when leaving the page.
  useEffect(() => {
    if (!project) return
    const previousTitle = document.title
    document.title = `${project.title} | ${site.name}`
    return () => {
      document.title = previousTitle
    }
  }, [project])

  if (!project) return <NotFound />

  const label = [project.category, project.year, project.status].filter(Boolean).join(' · ')

  // Show the card image at the top, unless the gallery already includes it.
  const { image, gallery } = project
  const showCover = image && !gallery.some((item) => item.src === image.src)

  return (
    <article className="detail container">
      <Link to="/#projects">← All projects</Link>

      <header className="detail__header">
        <p className="label">{label}</p>
        <h1>{project.title}</h1>
        {project.context && <p className="detail__context">{project.context}</p>}
      </header>

      {showCover && <img className="detail__cover" src={asset(image.src)} alt={image.alt} />}

      <DetailSection title="Overview" content={project.summary} />
      <DetailSection title="Problem or motivation" content={project.motivation} />
      <DetailSection title="Objectives" content={project.objectives} />
      <DetailSection title="My role" content={project.role} />
      <DetailSection title="Technologies and tools" content={project.technologies} />
      <DetailSection title={project.featuresTitle} content={project.features} />
      <DetailSection title="Development process" content={project.process} />
      <DetailSection title="Results or current status" content={project.results ?? project.status} />
      <DetailSection title="Challenges and lessons learned" content={project.lessons} />

      {gallery.length > 0 ? (
        <section className="detail-images">
          <h2>Images</h2>
          <div className="detail-images__grid">
            {gallery.map((item) => (
              <figure key={item.src}>
                <img src={asset(item.src)} alt={item.alt} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : (
        <Placeholder>project images</Placeholder>
      )}

      {project.repository ? (
        <a className="detail__repository" href={project.repository}>
          View the code on GitHub
        </a>
      ) : (
        <Placeholder>GitHub repository link, if available</Placeholder>
      )}
    </article>
  )
}
