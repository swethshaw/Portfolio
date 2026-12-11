// How the work gets done, plus the two reference diagrams. General habits, not a description of any employer's system.

export const practices = [
  { title: 'Modular architecture', text: 'Routes, rules and data access live apart, so each can change alone.' },
  { title: 'Clean code', text: 'Small functions, plain names, and comments that explain why.' },
  { title: 'REST API design', text: 'Consistent routes, validated input and status codes that mean something.' },
  { title: 'Secure authentication', text: 'Hashed passwords, pinned signing algorithms and tokens checked on the server.' },
  { title: 'Authorization', text: 'Closed by default. Every record is checked against the person asking for it.' },
  { title: 'Database migrations', text: 'Schema changes are versioned and reviewed like any other code.' },
  { title: 'Automated testing', text: 'Tests target the rules that would hurt most if they broke.' },
  { title: 'Containerization', text: 'Multi-stage images with health checks and nothing left over from the build.' },
  { title: 'Infrastructure as code', text: 'If it can’t be rebuilt from the repository, it isn’t finished.' },
  { title: 'Version control', text: 'Focused commits and pull requests that read as a history of decisions.' },
  { title: 'Continuous integration', text: 'Every change is built, checked and scanned for leaked secrets.' },
  { title: 'Automated deployment', text: 'Releases follow the same steps each time, and can be rolled back.' },
];

export interface FlowStep { title: string; text: string; icon: string }

export const requestFlow: FlowStep[] = [
  { title: 'Web and mobile clients', text: 'React, Next.js, React Native', icon: 'browser' },
  { title: 'Reverse proxy or gateway', text: 'TLS, routing, rate limits', icon: 'shield' },
  { title: 'Application services', text: 'REST and WebSocket endpoints', icon: 'server' },
  { title: 'Business logic', text: 'Rules, permissions, validation', icon: 'layers' },
  { title: 'Database and storage', text: 'PostgreSQL, MongoDB', icon: 'database' },
];

export const deliveryFlow: FlowStep[] = [
  { title: 'Source code', text: 'A reviewed pull request', icon: 'code' },
  { title: 'Automated tests', text: 'Unit, API and type checks', icon: 'flask' },
  { title: 'CI pipeline', text: 'GitHub Actions', icon: 'cycle' },
  { title: 'Container build', text: 'A small Docker image', icon: 'box' },
  { title: 'Container registry', text: 'Tagged by commit', icon: 'server' },
  { title: 'Deployment', text: 'AWS or Kubernetes', icon: 'cloud' },
];

export const currentFocus = ['Full-stack software engineering', 'Backend architecture', 'System design', 'Cloud infrastructure', 'DevOps automation', 'Secure software development'];
