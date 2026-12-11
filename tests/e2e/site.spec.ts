// What a visitor can do, checked in a real browser. The contact form's mail service is always replaced by a stand-in,
// so running these tests never sends an email.
import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['', 'resume/', 'projects/ruppy-khata/', 'projects/peerlearn/', 'projects/kubernetes-pipeline/', 'projects/aws-infrastructure/', 'projects/geo-attendance/'];
const MAIL = 'https://api.emailjs.com/**';

test.describe('every page', () => {
  for (const path of [...PAGES, '404.html']) {
    test(`/${path} loads cleanly, using only this site's files`, async ({ page, baseURL }) => {
      const problems: string[] = [];
      page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
      page.on('pageerror', (e) => problems.push(e.message));
      page.on('request', (r) => { if (!r.url().startsWith(new URL(baseURL!).origin) && !r.url().startsWith('data:')) problems.push(`outside request: ${r.url()}`); });
      await page.goto(path);
      await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
      await page.waitForLoadState('networkidle');
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page).toHaveTitle(/Sweth Shaw/);
      expect((await page.locator('meta[name=description]').getAttribute('content'))!.length).toBeGreaterThan(50);
      expect(problems).toEqual([]);
    });

    for (const theme of ['dark', 'light'] as const) {
      test(`/${path} has no accessibility violations (${theme})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
        await page.goto(path);
        const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
      });
    }
  }

  for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
    test(`nothing overflows sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      for (const path of PAGES) {
        await page.goto(path);
        // Measured element by element, because the page clips overflow and would otherwise hide the problem.
        const wide = await page.evaluate(() => [...document.querySelectorAll('body *')].filter((el) => {
          const box = el.getBoundingClientRect();
          return box.width > 0 && (box.right > innerWidth + 1 || box.left < -1) && !el.closest('.skip, .trap, .visually-hidden');
        }).map((el) => `${el.tagName}.${el.getAttribute('class')}`));
        expect(wide, `${path} at ${width}px`).toEqual([]);
      }
    });
  }
});

test.describe('navigation', () => {
  test('the section links work and mark where you are', async ({ page }) => {
    await page.goto('');
    for (const name of ['About', 'Experience', 'Skills', 'Projects', 'Contact']) {
      const link = page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name });
      await link.click();
      await expect(page.locator(`#${name.toLowerCase()}`)).toBeInViewport();
      await expect(link).toHaveAttribute('aria-current', 'location');
    }
  });

  test('the first Tab stop skips to the content', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'Safari leaves links out of Tab order by default');
    await page.goto('');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main')).toBeFocused();
  });

  test('the phone menu opens, closes with Escape and returns focus', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto('');
    const open = page.getByRole('button', { name: 'Open menu' });
    await open.click();
    const menu = page.getByRole('dialog', { name: 'Menu' });
    await expect(menu).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(open).toBeFocused();
    await open.click();
    await menu.getByRole('link', { name: 'Projects' }).click();
    await expect(menu).toBeHidden();
    await expect(page.locator('#projects')).toBeInViewport();
  });

  test('the phone menu reaches the résumé and case studies lead home', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto('projects/peerlearn/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.getByRole('dialog').getByRole('link', { name: 'Résumé' }).click();
    await expect(page).toHaveURL(/\/resume\/$/);
    await page.getByRole('link', { name: 'Home' }).first().click();
    await expect(page).toHaveURL(/\/Portfolio\/(#home)?$/);
  });

  test('every internal link and anchor leads somewhere, and only approved outside links exist', async ({ page, request, baseURL }) => {
    const origin = new URL(baseURL!).origin;
    const seen = new Set<string>(), outside = new Set<string>();
    for (const path of [...PAGES, '404.html']) {
      await page.goto(path);
      for (const href of await page.locator('a[href]').evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href))) (href.startsWith(origin) ? seen : outside).add(href);
    }
    for (const href of seen) {
      const [url, id] = href.split('#');
      const response = await request.get(url);
      expect(response.status(), href).toBe(200);
      if (id) expect(await response.text(), href).toContain(`id="${id}"`);
    }
    expect([...outside].sort()).toEqual(['https://github.com/swethshaw', 'https://github.com/swethshaw/micromouse-maze', 'https://github.com/swethshaw/terraform', 'https://ruppykhata.in/', 'https://swethshaw.github.io/Portfolio/', 'https://www.linkedin.com/in/swethshaw/']);
  });
});

test('the home page follows the intended order', async ({ page }) => {
  await page.goto('');
  const order = await page.locator('main > section').evaluateAll((all) => all.map((s) => s.id).filter(Boolean));
  expect(order).toEqual(['home', 'about', 'experience', 'capabilities', 'skills', 'projects', 'architecture', 'practices', 'education', 'contact']);
});

test('the project filter shows, hides and announces', async ({ page }) => {
  await page.goto('');
  const filters = page.getByRole('group', { name: 'Filter projects' });
  const shown = page.locator('.project:visible h3');
  await expect(shown).toHaveCount(8);
  await filters.getByRole('button', { name: 'Mobile', exact: true }).click();
  await expect(shown).toHaveText(['Ruppy Khata', 'Geo-Attendance', 'ReminderApp']);
  await expect(filters.getByRole('button', { name: 'Mobile', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-filter-status]')).toHaveText('Showing 3 projects in Mobile');
  for (const name of ['Full-Stack', 'Backend', 'Cloud', 'DevOps']) {
    await filters.getByRole('button', { name, exact: true }).click();
    expect(await shown.count(), name).toBeGreaterThan(0);
  }
  await filters.getByRole('button', { name: 'All', exact: true }).click();
  await expect(shown).toHaveCount(8);
});

test('the theme switch works, is remembered and follows the device until used', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('');
  const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(await background()).toBe('rgb(248, 250, 252)');
  await page.getByRole('button', { name: 'Switch colour theme' }).first().click();
  expect(await background()).toBe('rgb(8, 13, 23)');
  await page.goto('projects/peerlearn/');
  expect(await background()).toBe('rgb(8, 13, 23)');
});

test('choosing a layer in the illustration explains it', async ({ page }) => {
  await page.goto('');
  const button = page.getByRole('button', { name: 'Data', exact: true });
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('versioned migrations.')).toBeVisible();
  await expect(page.getByText('Web and mobile apps in React')).toBeHidden();
});

test.describe('contact form', () => {
  const fill = async (page: Page) => {
    await page.getByRole('textbox', { name: 'Name' }).fill('Test Person');
    await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com');
    await page.getByRole('textbox', { name: 'Message' }).fill('This is an automated test message.');
    await page.waitForTimeout(2100); // the form treats anything faster as a robot
  };
  const send = (page: Page) => page.getByRole('button', { name: 'Send message' }).click();

  test('explains what is missing and sends nothing', async ({ page }) => {
    let sent = 0;
    await page.route(MAIL, (r) => { sent++; return r.abort(); });
    await page.goto('#contact');
    await send(page);
    await expect(page.getByText('Enter your name.')).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused();
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveAttribute('aria-invalid', 'true');
    await page.getByRole('textbox', { name: 'Name' }).fill('Test');
    await expect(page.getByText('Enter your name.')).toBeHidden();
    expect(sent).toBe(0);
  });

  test('reports success only after the service accepts the message', async ({ page }) => {
    let body: { template_params: Record<string, string> } | undefined;
    await page.route(MAIL, (r) => { body = r.request().postDataJSON(); return r.fulfill({ status: 200, body: 'OK', headers: { 'access-control-allow-origin': '*' } }); });
    await page.goto('#contact');
    await fill(page);
    await send(page);
    await expect(page.getByRole('status')).toHaveText('Thank you. Your message has been sent.');
    expect(body!.template_params).toEqual({ user_name: 'Test Person', user_email: 'test@example.com', message: 'This is an automated test message.' });
    await expect(page.getByRole('textbox', { name: 'Message' })).toHaveValue('');
  });

  for (const [name, reply] of [['refuses', 400], ['is unreachable', 0]] as const) {
    test(`says so, and keeps the message, when the service ${name}`, async ({ page }) => {
      await page.route(MAIL, (r) => (reply ? r.fulfill({ status: reply, headers: { 'access-control-allow-origin': '*' } }) : r.abort()));
      await page.goto('#contact');
      await fill(page);
      await send(page);
      await expect(page.getByRole('status')).toContainText('was not sent');
      await expect(page.getByRole('textbox', { name: 'Message' })).toHaveValue('This is an automated test message.');
    });
  }

  test('never sends what looks automated', async ({ page }) => {
    let sent = 0;
    await page.route(MAIL, (r) => { sent++; return r.abort(); });
    await page.goto('#contact');
    await fill(page);
    await page.locator('#website').evaluate((el) => { (el as HTMLInputElement).value = 'spam'; });
    await send(page);
    await expect(page.getByRole('status')).toContainText('was not sent');
    expect(sent).toBe(0);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('all content is there, and controls that need scripts are not', async ({ page }) => {
    await page.goto('');
    await expect(page.locator('.project')).toHaveCount(8);
    await expect(page.getByText('carrying each release to AWS')).toBeVisible();
    await expect(page.locator('[data-filters]')).toBeHidden();
    await expect(page.getByText('The form needs JavaScript.')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Send message' })).toBeHidden();
  });
});

test('images load and describe themselves', async ({ page }) => {
  for (const path of PAGES) {
    await page.goto(path);
    for (const img of await page.locator('img').all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      expect((await img.getAttribute('alt'))!.length).toBeGreaterThan(15);
    }
  }
});

test('nothing keeps moving for people who prefer less motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('');
  // Colour fades are fine; this looks for movement, which always comes from a keyframe animation.
  expect(await page.evaluate(() => document.getAnimations().filter((a) => a instanceof CSSAnimation).length)).toBe(0);
});

test.describe('search and sharing', () => {
  test('metadata, structured data and the sitemap are complete', async ({ page, request }) => {
    const descriptions = new Set<string>();
    for (const path of PAGES) {
      await page.goto(path);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://swethshaw.github.io/Portfolio/${path}`);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://swethshaw.github.io/Portfolio/og.png');
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
      descriptions.add((await page.locator('meta[name=description]').getAttribute('content'))!);
      for (const data of await page.locator('script[type="application/ld+json"]').allTextContents()) expect(JSON.parse(data)['@context']).toBe('https://schema.org');
    }
    expect(descriptions.size).toBe(PAGES.length);
    await page.goto('');
    const types = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((d) => JSON.parse(d)['@type']);
    expect(types).toEqual(['WebSite', 'ProfilePage']);
    const sitemap = await (await request.get('sitemap-0.xml')).text();
    for (const path of PAGES) expect(sitemap).toContain(`<loc>https://swethshaw.github.io/Portfolio/${path}</loc>`);
    expect(sitemap).not.toContain('404');
    for (const file of ['og.png', 'favicon.svg', 'robots.txt']) expect((await request.get(file)).status(), file).toBe(200);
  });

  test('the résumé downloads as a PDF', async ({ request }) => {
    const pdf = await request.get('Sweth_Shaw_FullStack_Resume.pdf');
    expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
  });

  test('no page shows a phone number or email address', async ({ request }) => {
    for (const path of PAGES) {
      const html = await (await request.get(path)).text();
      expect(html.match(/[\w.+-]+@(?!example\.com)[\w-]+\.[a-z]{2,}/gi) ?? [], path).toEqual([]);
      expect(html.match(/\+91[\s-]?\d{5}/g) ?? [], path).toEqual([]);
    }
  });
});
