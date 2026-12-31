import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://cmarkey.com',
  // Downloaded from Google Fonts at build time and served from cmarkey.com:
  // visitors' browsers never contact Google.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Bricolage Grotesque',
      cssVariable: '--font-bricolage',
      weights: ['400 800'],
      subsets: ['latin', 'latin-ext'],
      // Avenir Next draws the → in dates, which Bricolage's subsets don't include.
      // Astro's metric-adjusted fallback would put Arial first and draw it instead.
      fallbacks: ['Avenir Next', 'sans-serif'],
      optimizedFallbacks: false,
      // Optical size, as the old Google Fonts URL requested (opsz 12..96).
      options: { experimental: { variableAxis: { opsz: [[12, 96]] } } },
    },
    {
      provider: fontProviders.google(),
      name: 'Caveat',
      cssVariable: '--font-caveat',
      weights: ['500 700'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['cursive'],
    },
  ],
});
