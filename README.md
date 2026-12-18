# Abdul Samad · Portfolio

A responsive one-page portfolio built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), with dark mode and SEO tags.

## Develop

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks, then builds to dist/
npm run preview  # serve the built site
```

## Editing content

All text lives in [`src/data/site.ts`](src/data/site.ts). Search it for `PLACEHOLDER` to find anything that still needs a real detail. Items flagged `placeholder: true` show a small "Placeholder" badge on the page until the flag is removed.

Other things to update before launch:

- `site` in [`astro.config.mjs`](astro.config.mjs): the real URL, used for canonical links, Open Graph and the sitemap.
- `public/og-image.png`: the 1200×630 link-preview image.
- Headshot: replace the monogram in [`src/components/Hero.astro`](src/components/Hero.astro).
- CV: put the PDF in `public/` and set `resumeUrl` in `site.ts`.

## Structure

```
src/
  data/site.ts         all portfolio content
  layouts/BaseLayout   <head>, SEO and theme script
  components/          Header, Hero, About, Projects (incl. research), Experience, Skills, Contact, Footer
  styles/global.css    Tailwind setup and dark-mode variant
```
