import { useEffect } from 'react'
import { useLocation } from 'react-router'

// '/#about' scrolls to the element with id="about".
// A link without a section starts at the top of the page.
export default function ScrollManager() {
  const location = useLocation()

  useEffect(() => {
    const section = document.getElementById(location.hash.slice(1))
    if (section) {
      section.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [location])

  return null
}
