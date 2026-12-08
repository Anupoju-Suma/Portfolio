# Suma Anupoju — Portfolio

A responsive React and Vite portfolio for Suma Anupoju, with an introduction, education timeline, skill logos, project cards, GitHub activity, and a mailto-based contact form.

## Run locally

From this directory:

```bash
npm install
npm run dev
```

Check the production build and code style with:

```bash
npm run build
npm run lint
```

## Personal assets and project details

The supplied professional portrait and current PDF resume are stored in `public/`; both resume links point to `public/resume-suma-anupoju.pdf`. `src/App.jsx` contains the profile links, education, certifications, and three projects from the resume. The StriversHere entry lists Vercel as its deployment platform; the resume did not include a public URL for it.

The project cards link to repositories or demos only when a URL is available. The “View more projects” button appears when there are more than three entries.

The contact form opens the visitor's default email app with the entered details. It does not store or transmit submissions to a server.

## GitHub Pages

The repository includes a GitHub Actions workflow at `../.github/workflows/deploy-pages.yml`. It builds this Vite app and deploys `dist` when a commit is pushed to `main`. The Vite base path is `/Portfolio/` in GitHub Actions and `/` for local or root-domain hosting.

To enable deployment, push the repository to GitHub and select **GitHub Actions** under **Settings → Pages → Build and deployment**. After a successful workflow run, the Pages settings show the public URL.

## Vercel

Import the repository into Vercel and set the project root to `my-portfolio`. Vite is detected automatically. The build command is `npm run build`, and the output directory is `dist`. The project supports root-path hosting, but an available Vercel project name and account are required to publish a `firstname-lastname-portfolio.vercel.app` URL.
