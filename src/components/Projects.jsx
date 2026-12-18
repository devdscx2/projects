import { Link } from 'react-router'
import { projectGroups, projects } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>Projects</h2>

        {/* Shortcuts to each group */}
        <ul className="project-jump">
          {projectGroups.map((group) => (
            <li key={group.id}>
              <Link to={`/#${group.id}`}>{group.title}</Link>
            </li>
          ))}
        </ul>

        {projectGroups.map((group) => (
          <div id={group.id} className="project-group" key={group.id}>
            <h3>{group.title}</h3>
            <div className="project-grid">
              {projects
                .filter((project) => project.group === group.id)
                .map((project, index) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    number={String(index + 1).padStart(2, '0')} // 1 becomes 01
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
