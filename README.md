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
src/layouts/Base.astro  <head>: meta tags, favicon, fonts
src/components/         Header, job cards, boarding-pass tickets, interest tiles
src/styles/global.css   Design tokens (colours, fonts, spacing) and layout
public/                 Copied as-is to the site root: CNAME, robots.txt, img/
```

## Deployment

A GitHub Action (`.github/workflows/deploy.yml`) type-checks and builds the site, then deploys it to GitHub Pages:

- on every push to `master`
- manually, from the Actions tab

The repository's Pages source must be set to **GitHub Actions** (Settings → Pages).

## Updating content

| Change | Where |
|---|---|
| Job, study, skill, interest, email or links | `src/data/site.ts` |
| Current job | Set `current: true` on it (yellow date pill and the "right now!" note) |
| Photo or favicon | Replace `public/img/profile.jpg` or `public/img/mini-profile.jpg`, keeping the exact file name |
| Accent colour | `--accent` at the top of `src/styles/global.css` |

CSS file names include a content hash, so browsers pick up changes on the next deploy without any manual cache-busting.
