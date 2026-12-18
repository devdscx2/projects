import { site } from '../data/site'
import { asset } from '../utils/asset'
import Placeholder from './Placeholder'

export default function About() {
  const showPhotoColumn = site.photo || site.showPlaceholders

  return (
    <section id="about" className="section section--white">
      <div className={showPhotoColumn ? 'container about about--with-photo' : 'container about'}>
        {showPhotoColumn && (
          <div className="about__photo">
            {site.photo ? (
              <img src={asset(site.photo)} alt="Portrait of David Costa" loading="lazy" />
            ) : (
              <Placeholder>professional photograph</Placeholder>
            )}
          </div>
        )}
        <div className="about__text">
          <h2>About me</h2>
          <p>
            I have an interdisciplinary background in engineering, materials science, research and
            software development. I like understanding how things work and solving technical
            problems, whether that means testing a material, analysing a process or writing an
            application.
          </p>
          <p>
            I enjoy learning new technologies and combining practical engineering with digital
            tools. Research and data help me make better decisions along the way.
          </p>
        </div>
      </div>
    </section>
  )
}
