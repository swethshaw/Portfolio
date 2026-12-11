# Sweth Shaw: portfolio

The source of [swethshaw.github.io/Portfolio](https://swethshaw.github.io/Portfolio/). A static site built with
[Astro](https://astro.build) and TypeScript: plain CSS, no UI framework, and a few kilobytes of JavaScript.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321/Portfolio/
npm run verify    # everything CI checks: types, lint, unit tests, build, browser and accessibility tests
```

Needs Node.js 22.12 or later, and Google Chrome for the browser tests.

## Change it

| To change | Edit |
| --- | --- |
| Name, tagline, links, contact form | `src/config/site.ts` |
| Jobs and education | `src/content/experience.ts` |
| Projects and case studies | `src/content/projects.ts`, `src/content/case-studies.ts` |
| Skills, capabilities, practices | `src/content/` |
| Colours, fonts, spacing | `src/styles/global.css` |
| Screenshots | `src/assets/shots/` |

After changing the opening section or anything on the résumé, rebuild the share image and PDF:
`npm run build && npm run assets && npm run build`.

This repository is public. Put nothing in it, comments included, that isn't ready to be read by anyone.

## Publish it

`.github/workflows/site.yml` tests every pull request and publishes each change that reaches `main`. It needs one
setting, once: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
