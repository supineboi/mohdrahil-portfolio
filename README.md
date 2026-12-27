# Mohd Rahil Khan — Portfolio

A responsive personal portfolio built with React, Vite, custom CSS, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Update content

Most portfolio content lives in `src/data/resumeData.js`:
- Profile and contact information
- Professional summary and highlights
- Skills and technologies
- Featured projects
- Work experience and education

Replace `src/assets/images/profile.jpg` to update the hero photograph. Replace `public/profile.jpg` to update the social preview image, and `public/resume.pdf` to update the downloadable resume.

## Deployment

The Vite build uses a relative asset base (`./`) so it can be hosted at a domain root or a project subpath. Build output is generated in `dist/`.
