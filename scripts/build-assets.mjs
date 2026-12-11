// Makes the two generated files in public/ from the built site: og.png (the preview shown when someone shares a link)
// and the résumé PDF. Both are photographs of real pages, so they can't drift from the site.
// Run after changing the opening section or the résumé: npm run build && npm run assets && npm run build
import { chromium } from '@playwright/test';
import { preview } from 'astro';

const PORT = 4388;
const LOCAL = `http://localhost:${PORT}`;
const PUBLIC = 'https://swethshaw.github.io';

const server = await preview({ root: new URL('..', import.meta.url).pathname.replaceAll('%20', ' '), server: { port: PORT }, logLevel: 'error' });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const card = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'dark', reducedMotion: 'reduce' });
  await card.goto(`${LOCAL}/Portfolio/`);
  await card.addStyleTag({ content: `
    .header, .hero .buttons, .hero .social, .hero .notes, .hero .intro, .hero .now { display: none !important }
    .hero .grid { min-height: 630px !important; grid-template-columns: 1.3fr 1fr !important; gap: 2rem !important; padding-block: 0 !important }
    .hero h1 { font-size: 108px !important } .hero .role { font-size: 42px !important } .hero .tagline { font-size: 27px !important; margin-top: 34px !important }
    .hero .specialisms { font-size: 15px !important; gap: 6px 22px !important; margin-top: 26px !important }` });
  await card.evaluate(() => document.fonts.ready);
  await card.screenshot({ path: 'public/og.png' });

  const sheet = await browser.newPage({ colorScheme: 'light' });
  await sheet.goto(`${LOCAL}/Portfolio/resume/`);
  // Links in the PDF must lead to the public site, not to this computer.
  await sheet.evaluate(([from, to]) => { for (const a of document.querySelectorAll('a')) if (a.href.startsWith(from)) a.href = a.href.replace(from, to); }, [LOCAL, PUBLIC]);
  await sheet.evaluate(() => document.fonts.ready);
  await sheet.pdf({ path: 'public/Sweth_Shaw_FullStack_Resume.pdf', format: 'A4', preferCSSPageSize: true, tagged: true, printBackground: true });
} finally {
  await browser.close();
  await server.stop();
}
