import { asset } from '../utils/asset'

// Shows the image, or a numbered panel when there is no image yet.
export default function ProjectImage({ image, number }) {
  if (!image) {
    return (
      <div className="project-image project-image--empty" aria-hidden="true">
        {number}
      </div>
    )
  }
  return <img className="project-image" src={asset(image.src)} alt={image.alt} loading="lazy" />
}
