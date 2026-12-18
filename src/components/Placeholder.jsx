import { site } from '../data/site'

// Marks missing information while building. Hidden when showPlaceholders is false.
export default function Placeholder({ children }) {
  if (!site.showPlaceholders) return null
  return <p className="placeholder">[To add: {children}]</p>
}
