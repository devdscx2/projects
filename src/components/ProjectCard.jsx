import { Link } from 'react-router'
import ProjectImage from './ProjectImage'

export default function ProjectCard({ project, number }) {
  // Joins the details that are available, such as "Materials science · 2024".
  const label = [project.category, project.year, project.status].filter(Boolean).join(' · ')

  return (
    <article className="project-card">
      <ProjectImage image={project.image} number={number} />
      <p className="label">{label}</p>
      <h4>{project.title}</h4>
      <p>{project.summary}</p>
      {project.technologies.length > 0 && (
        <ul className="tags" aria-label="Technologies and tools">
          {project.technologies.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      <Link
        className="project-card__link"
        to={`/projects/${project.slug}`}
        aria-label={`View project: ${project.title}`}
      >
        View project →
      </Link>
    </article>
  )
}
