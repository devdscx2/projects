import { experienceGroups } from '../data/experience'
import { site } from '../data/site'
import Placeholder from './Placeholder'

function Entry({ entry }) {
  return (
    <article className="entry">
      <p className="label">{entry.dates}</p>
      <h4>{entry.link ? <a href={entry.link}>{entry.title}</a> : entry.title}</h4>
      <p>{entry.organisation}</p>
      {entry.description && <p>{entry.description}</p>}
    </article>
  )
}

export default function Experience() {
  // Empty groups are visible only while building.
  const groups = experienceGroups.filter(
    (group) => group.entries.length > 0 || site.showPlaceholders,
  )
  if (groups.length === 0) return null

  return (
    <section id="experience" className="section section--white">
      <div className="container">
        <h2>Education and experience</h2>
        {groups.map((group) => (
          <div className="row" key={group.title}>
            <h3>{group.title}</h3>
            <div>
              {group.entries.map((entry) => (
                <Entry key={`${entry.title}-${entry.dates}`} entry={entry} />
              ))}
              {group.entries.length === 0 && (
                <Placeholder>{group.title.toLowerCase()}</Placeholder>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
