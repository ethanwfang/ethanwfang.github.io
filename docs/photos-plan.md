# Photos page plan

A new page that shows photos from travels. Images live in a Cloudflare R2 bucket; the site stays a static Astro build on GitHub Pages.

## Decisions

- **Host stays GitHub Pages.** The site is static and the browser loads each image from its own URL, so photo storage is independent of the host.
- **Storage: Cloudflare R2.** S3-compatible API, no download (egress) fees, 10 GB storage free per month. Chosen over:
  - AWS S3 + CloudFront: download fees and more setup (bucket policy, distribution, certificate).
  - Supabase Storage: brings a database and auth the gallery does not need; downloads above the plan limit cost money.
  - Photos in the repo: GitHub Pages caps a site at 1 GB.
- **Domain: buy one at Cloudflare Registrar** (about $10–11/year for `.com`, renewal at the same price). Porkbun is the fallback. Avoid registrars with low first-year and high renewal prices.

## Steps

1. **Domain.** Buy a domain at Cloudflare Registrar. Optionally point the main site at it later (GitHub Pages custom domain + `site` in `astro.config.mjs`).
2. **Bucket.** Create an R2 bucket. Attach a public custom domain such as `photos.<domain>`. Do not use the `r2.dev` URL in production; it is rate-limited.
3. **Credentials.** Create an R2 API token scoped to the bucket. Keep it in a local, git-ignored env file; it is only used by the upload script, never by the build or the browser.
4. **Upload script** (local, e.g. `scripts/upload-photos.mjs`):
   - Read photos from a local folder.
   - Use `sharp` (already installed with Astro) to make a thumbnail and a full-size WebP per photo.
   - Read EXIF for date and place; strip GPS and other EXIF from the uploaded files.
   - Upload with the S3 SDK pointed at the R2 endpoint.
   - Write a manifest (e.g. `src/data/photos.json`) in the shape of `GalleryPhoto` in `src/data/gallery.ts` (`src`, `webp`, `alt`, `width`, `height`), plus date, place and thumbnail URL.
5. **Page.** Add `src/pages/photos.astro` that reads the manifest at build time and renders a grid, using the existing `.box` style and tokens in `src/styles/global.css`. Set `width`/`height` on each `<img>` and use `loading="lazy"`.
6. **Deploy.** Commit the manifest; the existing GitHub Actions workflow builds and deploys with no changes.

## Open questions

- Domain name to buy.
- Group photos by trip, by place, or as one grid.
- Whether to link the page from the home page.
