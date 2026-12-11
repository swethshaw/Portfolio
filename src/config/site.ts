// Everything that identifies the site: name, wording, links and navigation.
// One place, so a change of title or link reaches the header, footer, résumé and search metadata together.

export const site = {
  name: 'Sweth Shaw',
  role: 'Software Engineer',
  specialisms: ['Full-Stack Engineering', 'Backend Systems', 'Cloud & DevOps'],
  tagline: 'I build software that goes beyond the interface.',
  intro:
    'Web and mobile applications, the backend services and databases behind them, and the cloud infrastructure that keeps them running.',
  description:
    'Sweth Shaw is a software engineer building web and mobile applications, backend services, databases and automated cloud infrastructure.',
  closing: 'Design thoughtfully. Engineer reliably. Deploy confidently.',
} as const;

export const links = {
  github: 'https://github.com/swethshaw',
  linkedin: 'https://www.linkedin.com/in/swethshaw/',
  // Set to an address to show it on the contact section and résumé. Null keeps it off the public site.
  email: null as string | null,
  resumePdf: 'Sweth_Shaw_FullStack_Resume.pdf',
} as const;

// The contact form sends through EmailJS from the visitor's browser. These three values are public identifiers by
// design (they were on the previous site too) and can't read mail. Set to null to show a LinkedIn prompt instead.
export const contactService: { publicKey: string; serviceId: string; templateId: string } | null = {
  publicKey: 'rGKkILJ2qq6-f43vQ',
  serviceId: 'service_bkdn86n',
  templateId: 'template_pixc215',
};

// `section` is the id on the home page; the résumé is a page of its own.
export const navigation = [
  { label: 'Home', section: 'home' },
  { label: 'About', section: 'about' },
  { label: 'Experience', section: 'experience' },
  { label: 'Skills', section: 'skills' },
  { label: 'Projects', section: 'projects' },
  { label: 'Contact', section: 'contact' },
] as const;

/** Adds the hosting prefix (/Portfolio/) to a path inside the site. */
export const path = (to = ''): string => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${to.replace(/^\//, '')}`;
