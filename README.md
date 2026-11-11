# Suma Anupoju — Portfolio

A responsive React and Vite portfolio featuring an introduction, about section, technical skills, internship status, projects, education, and contact details.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To check the production build and code style, run:

```bash
npm run build
npm run lint
```

## Personalize before publishing

1. Update the profile copy, skills, projects, and education in `src/App.jsx`.
2. Add verified GitHub repository URLs to each project. They were not included in the supplied resume, so the project cards currently identify them as missing.
3. Add internship details and a LinkedIn profile URL if available. The resume supplied no internship entries or profile URLs.
4. Replace `public/resume-suma-anupoju.docx` with the final resume file, keeping the same filename or updating the download link in `src/App.jsx`.
5. Publish the project using a static host such as GitHub Pages, Netlify, or Vercel. For a production build, run `npm run build`; Vite writes the output to `dist/`.
