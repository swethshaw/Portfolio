// Icons as plain SVG markup, drawn while the site is built. No icon font or library reaches the visitor.
import * as simpleIcons from 'simple-icons';

/** 24x24 outline icons, used for anything that isn't a product's logo. */
export const lineIcons: Record<string, string> = {
  layers: '<path d="M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  server: '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h.01M6 17.5h.01M11 6.5h7M11 17.5h7"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z"/>',
  flow: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M6.5 10v4.5a3 3 0 0 0 3 3H14"/>',
  migrate: '<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="12" r="2.5"/><path d="M6 7.5v9M6 12h9.5"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4"/>',
  flask: '<path d="M9 3h6M10 3v6.5L4.6 18.4A1.8 1.8 0 0 0 6.2 21h11.6a1.8 1.8 0 0 0 1.6-2.6L14 9.5V3M7.2 15h9.6"/>',
  browser: '<rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="M2 9h20M6 6.5h.01M9 6.5h.01"/>',
  code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  box: '<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>',
  cycle: '<path d="M20 11a8 8 0 0 0-14.3-4L3 10M3 5v5h5M4 13a8 8 0 0 0 14.3 4L21 14M21 19v-5h-5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  down: '<path d="M12 4v12M6 11l6 6 6-6M5 21h14"/>',
  external: '<path d="M8 16 18 6M9 6h9v9"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>',
};

// Brand colours that would disappear against one of the two themes, replaced by a readable shade.
const onDark: Record<string, string> = { amazonwebservices: '#FF9900', jsonwebtokens: '#FFFFFF', socketdotio: '#FFFFFF', kotlin: '#A78BFA', nextdotjs: '#FFFFFF', express: '#FFFFFF', expo: '#FFFFFF', vercel: '#FFFFFF', github: '#FFFFFF', prisma: '#E2E8F0', jest: '#E0607E', redux: '#A78BFA', terraform: '#A078F0', nodedotjs: '#6CC24A', postgresql: '#7AA5E8', python: '#5B9BD5', css3: '#3B9AE1', ansible: '#FF5A5A', fastapi: '#22C3A6', typescript: '#4C9AEA', kubernetes: '#5C8DF0', nginx: '#26B356', nestjs: '#F2547D' };
const onLight: Record<string, string> = { supabase: '#1F8A5B', puppeteer: '#1F8577', react: '#0891B2', linux: '#B7860B', javascript: '#A88B00', amazonwebservices: '#C2640A', amazonec2: '#C2640A', tailwindcss: '#0891B2', pytest: '#0878B8', githubactions: '#1D6FE0', fastapi: '#00806F', mongodb: '#2F7D37', nodedotjs: '#3F8F2F', nginx: '#00852F', git: '#D9381E', expo: '#0B1220', express: '#0B1220', nextdotjs: '#0B1220', vercel: '#0B1220', github: '#0B1220' };

/** A product's logo, with the colour to use in each theme. Throws on a misspelt name, so the build catches it. */
export function brandIcon(slug: string): { path: string; light: string; dark: string } {
  const key = `si${slug[0].toUpperCase()}${slug.slice(1)}`;
  const icon = (simpleIcons as unknown as Record<string, { path: string; hex: string } | undefined>)[key];
  if (!icon) throw new Error(`No logo called "${slug}" in simple-icons`);
  return { path: icon.path, light: onLight[slug] ?? `#${icon.hex}`, dark: onDark[slug] ?? `#${icon.hex}` };
}
