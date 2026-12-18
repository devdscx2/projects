# David Costa: Portfolio

Personal portfolio website built with React, Vite and plain CSS.

## Install and run

You need [Node.js](https://nodejs.org) (current LTS version).

```powershell
npm install
npm run dev
```

Open the address shown in the terminal. Press `Ctrl+C` to stop.

If PowerShell blocks `npm`, use `npm.cmd` instead.

## Update the content

| To change | Edit |
|---|---|
| Email, LinkedIn, GitHub, CV or photo | `src/data/site.js` |
| Projects | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Education and experience | `src/data/experience.js` |
| About text | `src/components/About.jsx` |
| Colours and fonts | Top of `src/styles/global.css` |

- Put images in `public/images/` and the CV in `public/documents/`.
- Use lowercase file names without spaces.
- To add a project, copy a block in `projects.js` and give it a new `slug`. Its card and page are created automatically.

Yellow `[To add: ...]` notes mark missing information. Before launch, set `showPlaceholders` to `false` in `src/data/site.js` to hide them.

## Check the final version

```powershell
npm run lint
npm run build
npm run preview
```

## Publish on GitHub Pages

Live address: https://devdscx2.github.io/projects/

1. In the `projects` repository, open **Settings > Pages** and set **Source** to **GitHub Actions** (first time only).
2. Push to the `main` branch. Every push updates the site.

If you rename the repository, change `base` in `vite.config.js` and the `og:url` address in `index.html` to match.

## Publish on Vercel instead

Change `base` in `vite.config.js` to `/`, then import the repository at [vercel.com](https://vercel.com). Vite is detected automatically.
