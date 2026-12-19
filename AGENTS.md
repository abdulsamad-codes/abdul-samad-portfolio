# Agent Notes

- Stack: Astro 7 + Tailwind CSS 4 (via `@tailwindcss/vite`), static output, npm. Node >= 22.23.4.
- Verify with `npm run build` (runs `astro check` then `astro build`). There are no tests.
- All site content is in `src/data/site.ts`; components only render it. Search for `PLACEHOLDER` for unfinished content.
- Dark mode is class-based (`.dark` on `<html>`), set before paint by the inline script in `src/layouts/BaseLayout.astro`.
- Do not publish Abdul's phone number on the site.
