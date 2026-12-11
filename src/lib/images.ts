// Finds a screenshot by name, so content files can refer to one without knowing about the image pipeline.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/shots/*.png', { eager: true });

export function screenshot(name: string): ImageMetadata {
  const found = files[`../assets/shots/${name}.png`];
  if (!found) throw new Error(`No screenshot called "${name}" in src/assets/shots`);
  return found.default;
}
