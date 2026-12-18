// Your personal details and site settings.
// Leave a value as null until you have it. Its link or button stays hidden.
export const site = {
  name: 'David Costa',
  location: 'Belgium',
  email: null, // 'name@example.com'
  linkedin: null, // full URL, starting with https://
  github: 'https://github.com/devdscx2',
  cv: null, // 'documents/david-costa-cv.pdf' (file goes in public/documents)
  photo: null, // 'images/david-costa.webp' (file goes in public/images)

  // true while building: yellow "[To add: ...]" notes are visible.
  // false at launch: the notes and any empty sections are hidden.
  showPlaceholders: false,
}

// Used by the navigation bar and the footer.
// Each "to" matches the id of a section on the homepage.
export const navLinks = [
  { label: 'Home', to: '/#home' },
  { label: 'Projects', to: '/#projects' },
  { label: 'About', to: '/#about' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Contact', to: '/#contact' },
]
