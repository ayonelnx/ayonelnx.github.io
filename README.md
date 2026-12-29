# Ayone website

React + TypeScript + Vite. The original DesignArena UI is kept as the foundation; the changes focus on content, route handling and the AyOS sub-site.

## Pages

- `/` — original Ayone portfolio and home page.
- `/blog/` — Markdown posts from `blog/posts/`.
- `/distros.html` — subjective Linux distribution overview based on the existing Ayone list.
- `/files/` — files from `files/` with search, preview and direct links.
- `/ayos/` — AyOS landing page.
- `/ayos/docs/` — AyOS documentation index.
- `/ayos/docs/reconstruction.html` — 2027 reconstruction plan.
- `/ayos/docs/installation.html` — releases and installation notes.

## Blog and files

Blog posts belong in `blog/posts/*.md`. Small scripts, images and other downloads belong in `files/`.

Run `npm run content:index` to regenerate `content-index.json`. Blog and files are read straight from GitHub content endpoints — same-origin copy first, then `raw.githubusercontent.com`, then the jsDelivr mirror. The GitHub REST API is never used, so there are no 60-requests-per-hour limits. If the static index is missing or outdated, the site rebuilds it live from the repository file tree via the jsDelivr data API (also unlimited), and finally falls back to a local browser cache for offline use. When the Cloudflare Workers origin (`workers.dev`) is connected later, its base URL goes into `WORKER_BASE` in `src/lib/githubContent.ts` and becomes the first remote source. No CDN can guarantee zero downtime, but every source has at least two fallbacks.

During production builds, the index is regenerated, then the Markdown posts, blog images, files, `CNAME`, `.nojekyll` and the existing root `ava.png` (when present) are copied into `dist/`. The uploaded DesignArena archive did not include `ava.png`, so keep that existing repository asset when merging this project.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Deploy the contents of `dist/` as the static site root. The multi-page build keeps direct URLs available on static hosts such as GitHub Pages.
