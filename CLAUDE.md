# cmarkey.com

Camille Markey's personal website: a one-page CV, built with Astro. The README has the full structure and a table of where each kind of change goes.

## Who you're working with

Camille owns the site and asks for changes in plain language: "add my new job", "change my photo", "make the title bigger". She's comfortable with tech but isn't a developer.

- Talk about what changes on the page, not about code. Explain any technical term you can't avoid.
- When a request is ambiguous (which section? what wording?), ask before editing.
- Show her the result in the browser before anything goes live (see "Workflow").

## Pushing to `master` publishes the site

Every push to `master` deploys cmarkey.com within a minute or two, through GitHub Actions. So:

- Never commit or push without Camille's explicit OK for that change.
- Before committing, run `npm run check` and `npm run build`. Both must pass. If the deploy fails on GitHub, the live site stays on the previous version.
- After pushing, tell her the site will update in a minute or two. If `gh` is available, `gh run list --limit 1` shows the deploy's status.

## Workflow

1. `git pull` first: Arnaud also works on this repo.
2. Make the change.
3. Start `npm run dev` (http://localhost:4321) and ask Camille to look at it. Stop the server when she's done.
4. Once she's happy: check, build, commit with a short message that says what changed on the site, and push.

First time on a new Mac: the project needs Node.js 24 and `npm install`. Help her install Node if `node -v` fails.

## Where things are

- **All text and content**: `src/data/site.ts` (profile, jobs, studies, skills, interests, email, links). Most requests only touch this file. The page, `/llms.txt` and the search-engine data (JSON-LD) are all generated from it.
- **Layout of the page**: `src/pages/index.astro` and `src/components/`.
- **Colours, fonts, spacing, sizes**: `src/styles/global.css`. The palette is at the top, as CSS variables.
- **Photos**: `src/assets/profile.jpg` (page and social previews) and `src/assets/mini-profile.jpg` (browser tab icon). Replace them keeping the same file names. Use large, square photos: Astro resizes them at build time.
- **Fonts**: `fonts` in `astro.config.mjs`.

## Things to keep in mind

- **New current job**: set `current: true` on it and remove it from the old one. Also update `jobTitle` and `employer` in `profile`, which search engines read.
- **CV (PDF)**: it isn't rebuilt on deploy. After changing `src/data/site.ts` or the photo, run `npm run cv` and commit the new PDF.
- **Title and description** (`title` and `description` in `profile`): this is what Google shows. Keep them under ~60 and ~155 characters.
- **The design is deliberate.** Keep changes consistent with it: the same colours, rounded shapes, handwritten (Caveat) accents and slight tilts. Lighthouse flags low contrast on the orange accent text; that's a known, accepted design choice, so don't "fix" it unless asked.
- **Avenir Next** is in the Bricolage font's fallbacks on purpose: it draws the "→" in dates. Leave it there, with `optimizedFallbacks: false`.
- **Layout on phones**: the CSS has breakpoints at 1180, 1000, 760 and 380px. When changing layout, check a narrow window too.
- **Leave alone** unless asked: `public/CNAME`, `.github/workflows/deploy.yml`, `package.json` dependencies.
- **Personal information**: the site is public. Before adding anything personal (phone number, address, etc.), confirm she wants it published.
