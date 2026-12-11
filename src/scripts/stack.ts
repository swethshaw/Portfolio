// The layered illustration on the home page: pointing at, focusing or pressing a layer shows what it covers.
const stack = document.querySelector<HTMLElement>('[data-stack]');

function choose(layer: string) {
  if (!stack) return;
  stack.dataset.active = layer;
  for (const b of stack.querySelectorAll<HTMLButtonElement>('button[data-layer]')) b.setAttribute('aria-pressed', String(b.dataset.layer === layer));
  // Hidden notes would otherwise be read out by the live region, so only the visible one is exposed.
  for (const n of stack.querySelectorAll<HTMLElement>('[data-note]')) n.ariaHidden = String(n.dataset.note !== layer);
}

if (stack) {
  choose('0');
  for (const el of stack.querySelectorAll<HTMLElement | SVGElement>('[data-layer]')) {
    el.addEventListener('click', () => choose(el.dataset.layer!));
    if (matchMedia('(hover: hover)').matches) el.addEventListener('pointerenter', () => choose(el.dataset.layer!));
  }
}
