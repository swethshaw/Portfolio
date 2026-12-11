// Behaviour shared by every page: theme, menu, current section and card highlights.
// Nothing here is needed to read the site; each part only adds to what already works.

const root = document.documentElement;

// --- theme -------------------------------------------------------------------------------------------------
const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);

function paintBrowserBar() {
  if (!root.dataset.theme) return; // the two media-specific tags already follow the device
  for (const tag of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) tag.content = isDark() ? '#080d17' : '#f8fafc';
}

for (const button of document.querySelectorAll('[data-theme-toggle]')) {
  button.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch { /* private browsing: the choice lasts for this page */ }
    paintBrowserBar();
  });
}
paintBrowserBar();

// --- mobile menu -------------------------------------------------------------------------------------------
const menu = document.querySelector<HTMLDialogElement>('[data-menu]');
const opener = document.querySelector<HTMLElement>('[data-menu-open]');
opener?.addEventListener('click', () => { menu?.showModal(); root.style.overflow = 'hidden'; });
document.querySelector('[data-menu-close]')?.addEventListener('click', () => menu?.close());
menu?.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) menu.close(); });
// Safari doesn't focus a button when it's clicked, so it can't return focus to it by itself.
menu?.addEventListener('close', () => { root.style.overflow = ''; opener?.focus({ preventScroll: true }); });
// A phone turned sideways can be wide enough for the normal navigation.
matchMedia('(min-width: 900px)').addEventListener('change', (e) => { if (e.matches) menu?.close(); });

// --- current section ---------------------------------------------------------------------------------------
// Marks the link for whichever section crosses the upper third of the screen.
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav], [data-toc]')];
const targets = navLinks.map((a) => document.getElementById(a.dataset.nav ?? a.dataset.toc ?? '')).filter((el) => el !== null);
if (targets.length) {
  const watcher = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      const link = navLinks.find((a) => (a.dataset.nav ?? a.dataset.toc) === target.id);
      if (isIntersecting) link?.setAttribute('aria-current', 'location');
      else link?.removeAttribute('aria-current');
    }
  }, { rootMargin: '-33% 0px -66% 0px' });
  for (const t of new Set(targets)) watcher.observe(t);
}

// --- card highlight ----------------------------------------------------------------------------------------
if (matchMedia('(hover: hover)').matches) {
  document.addEventListener('pointermove', (e) => {
    const card = (e.target as Element).closest?.<HTMLElement>('.card');
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - box.left}px`);
    card.style.setProperty('--y', `${e.clientY - box.top}px`);
  }, { passive: true });
}

export {}; // makes this file a module, so its names stay private
