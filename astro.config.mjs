// Astro builds plain HTML files, so GitHub Pages can keep hosting the site and pages load with almost no JavaScript.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // A project site lives under /Portfolio/, so every internal link and asset needs that prefix.
  // Moving to a custom domain later means changing these two lines (and SITE_URL in public/robots.txt).
  site: 'https://swethshaw.github.io',
  base: '/Portfolio/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Inline CSS removes the only render-blocking request, which is what decides how soon the headline appears.
  build: { inlineStylesheets: 'always' },
  // Scripts stay in files: the content security policy in Base.astro allows files but not inline scripts.
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});
