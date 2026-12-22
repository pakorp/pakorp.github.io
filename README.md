# Paul Korp - Portfolio & CV

Responsive portfolio and CV built with SvelteKit and Tailwind CSS, showcasing my experience as a DevOps enthusiast and full-stack developer, my homelab, projects and certifications.

**Live site:** [vilde.dev](https://vilde.dev) (canonical, served from my homelab cluster) · mirror at [pakorp.github.io](https://pakorp.github.io)

## Tech stack

- SvelteKit (Svelte 5) with `adapter-static`; every page is prerendered
- TypeScript, Tailwind CSS
- Content lives in one typed data file: `src/lib/data/data.ts`

## Development

Needs Node 22.17+ (SvelteKit 3); CI and the image use Node 24.

```sh
npm ci
npm run dev        # dev server (the "Download CV" links 404 here: the PDF is made by `npm run build`)
npm run check      # svelte-check
npm run lint       # prettier + eslint
npm run test:unit  # vitest (browser tests need: npx playwright install chromium)
npm run build      # static site in build/, plus the CV PDF (needs: npx playwright install chromium)
npm run preview    # serves SvelteKit's output, not build/: no CV PDF here (e2e checks build/ instead)
npm run lighthouse # Lighthouse scores of the built site (run `npm run build` first); fails below the floors in scripts/lighthouse.mjs
npm run verify     # everything CI's verify job runs
```

`npm ci` (via `prepare`) points git at `.githooks/`, so `git push` runs `npm run verify` first, the same checks as CI. Skip it once with `git push --no-verify`.

## Deployment

Every push to `main` runs `.github/workflows/ci.yml`: a `verify` job (type check, lint, unit tests, e2e tests including axe accessibility checks, Lighthouse score floors, build), then, only if it passes:

- `pages` deploys that `build/` to GitHub Pages with GitHub's Pages actions (repo setting: Pages source = GitHub Actions). No branch holds build output.
- `image` copies that same verified `build/` into an unprivileged nginx image (`Dockerfile`, `deploy/`) and pushes it to GHCR. ArgoCD in the homelab cluster rolls it out to vilde.dev within about an hour. To build the image locally, run `npm run build` first.

---

_Top graduate of kood/Jõhvi Batch 4 | DevOps Enthusiast | Based in Tallinn, Estonia_
