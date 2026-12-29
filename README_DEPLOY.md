# Ayone — build and deployment

This is the original React + Vite DesignArena project with the approved portfolio layout retained.

## Local preview

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The Vite build includes `404.html`, `/ayos/`, `/ayos/docs/`, `/blog/`, `/files/` and `/distros.html`.

## GitHub Pages

For the GitHub Actions Pages workflow, set the repository's **Settings → Pages → Build and deployment → Source** to **GitHub Actions** once. Then commit the project to the `main` branch. The workflow builds `dist/` and deploys it to Pages.
