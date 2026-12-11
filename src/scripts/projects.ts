// The project filter. Cards are only hidden, never removed, so the page works in full without this script.
import { announce, matches } from '../lib/filter.ts';

const bar = document.querySelector('[data-filters]');
const status = document.querySelector('[data-filter-status]');
const cards = [...document.querySelectorAll<HTMLElement>('[data-categories]')];

bar?.addEventListener('click', (e) => {
  const button = (e.target as Element).closest<HTMLButtonElement>('[data-filter]');
  if (!button) return;
  const selected = button.dataset.filter!;
  for (const b of bar.querySelectorAll('[data-filter]')) b.setAttribute('aria-pressed', String(b === button));
  let shown = 0;
  for (const card of cards) {
    const show = matches(selected, card.dataset.categories!.split('|'));
    card.hidden = !show;
    if (show) shown++;
  }
  if (status) status.textContent = announce(selected, shown);
});
