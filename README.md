# cmarkey.com

Source of [cmarkey.com](https://cmarkey.com), Camille Markey's personal website: a one-page CV.

Built with [Astro](https://astro.build) as a static site: plain HTML and CSS, no client-side JavaScript.

## Running locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run check    # type-checks the project
```

## Structure

```
src/data/site.ts        All the content: profile, experience, education, skills, interests
src/pages/index.astro   The page
src/pages/sitemap.xml.ts Generates /sitemap.xml (lastmod = build date)
src/pages/llms.txt.ts   Generates /llms.txt from the same data
src/layouts/Base.astro  <head>: title, meta and social tags, JSON-LD, icons, fonts
astro.config.mjs        Site URL and fonts (Bricolage Grotesque, Caveat), self-hosted
src/assets/             Portrait and favicon photo, resized and converted at build time
src/components/         Header, job cards, boarding-pass tickets, interest tiles
src/styles/global.css   Design tokens (colours, fonts, spacing) and layout
public/                 Copied as-is to the site root: CNAME, robots.txt
```

## Deployment

A GitHub Action (`.github/workflows/deploy.yml`) type-checks and builds the site, then deploys it to GitHub Pages:

- on every push to `master`
- manually, from the Actions tab

The repository's Pages source must be set to **GitHub Actions** (Settings → Pages).

## Updating content

| Change | Where |
|---|---|
| Job, study, skill, interest, email or links | `src/data/site.ts`. The page, `llms.txt` and the JSON-LD all update from it |
| Page title or search description | `title` and `description` in `src/data/site.ts` (keep them under ~60 and ~155 characters) |
| Current job | Set `current: true` on it (yellow date pill and the "right now!" note), and update `jobTitle` and `employer` in `profile` |
| CV (PDF) | Run `npm run cv` after changing the content: it prints the `/cv` page (`src/pages/cv.astro`) to `public/camille-markey-cv.pdf`. Needs Google Chrome |
| Photo or favicon | Replace `src/assets/profile.jpg` or `src/assets/mini-profile.jpg`, keeping the exact file name |
| Fonts | `fonts` in `astro.config.mjs`. They're downloaded from Google Fonts at build time and served from cmarkey.com, so visitors never contact Google |
| Accent colour | `--accent` at the top of `src/styles/global.css` |

Use a large, square photo: the page, social previews and icons are all resized from it.

CSS and image file names include a content hash, so browsers pick up changes on the next deploy without any manual cache-busting.
