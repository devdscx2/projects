import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Must match the GitHub repository name: devdscx2/projects.
  // Use '/' for a repository named <username>.github.io, or for Vercel.
  base: '/projects/',
})
