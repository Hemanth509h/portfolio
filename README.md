# Portfolio

Personal portfolio of Peddaboina Hemanth Kumar, built with React, Vite and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm start` | Serve the production build on port 4173 |
| `npm run lint` | Run ESLint |

## Updating content

Everything lives in `src/components/section/`:

- **Projects:** the `PROJECTS` array in `Projects.jsx`
- **Skills:** `SKILL_CATEGORIES` in `skills.jsx`
- **Experience:** `EXPERIENCES` in `Experience.jsx`
- **Stats and bio:** `Aboutme.jsx`
- **Education:** `EDUCATION` in `Education.jsx`
- **Contact details and EmailJS IDs:** `contact.jsx`

The downloadable CV is `public/Peddaboina_Hemanth_Kumar_CV.pdf`. Edit `cv/cv.html`, then rebuild it:

```bash
google-chrome --headless --no-pdf-header-footer --print-to-pdf=public/Peddaboina_Hemanth_Kumar_CV.pdf cv/cv.html
```

SEO tags and structured data are in `index.html`; `robots.txt`, `sitemap.xml` and the link preview image (`og-image.png`) are in `public/`. If the domain changes, update it in the first three.

Theme colours are CSS variables in `src/index.css`.

Resize images before adding them (about 1200px wide, WebP):

```bash
ffmpeg -i input.png -vf scale=1200:-2 -c:v libwebp -quality 80 output.webp
```

## Deployment

`vercel.json` configures the Vercel build and sends all routes to `index.html`.
