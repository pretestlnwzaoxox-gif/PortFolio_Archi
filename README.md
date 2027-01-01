# Portfolio Archi

A GitHub-style portfolio for projects, competitions and certificates, built with React (JavaScript) and Vite.

```bash
npm install
npm run dev      # opens at http://localhost:5173
npm run build    # writes the files to deploy into dist/
```

- Personal details: `src/data/profile.js`
- Projects: `src/data/projects.js`
- Competitions: `src/data/competitions.js`
- Certificates: `src/data/certificates.js`. Put an image or PDF in `public/certificates`, then set `file: '/certificates/filename.pdf'`
- Photos: put them in `public/images`, then set `image: '/images/filename.jpg'` on the item
- System diagrams: `diagram` on each project in `src/data/projects.js`
- Colors and type: `src/index.css`

The site uses paths such as `/projects/...`, so the host must serve `index.html` for every path (SPA fallback).
