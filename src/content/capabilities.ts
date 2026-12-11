// The ten capability tiles. `proof` names the project that shows it, so a claim can be checked;
// `next` is what the same project doesn't do yet, so experience and learning stay visibly separate.

export interface Capability {
  id: string;
  title: string;
  icon: string;
  text: string;
  proof?: { label: string; project: string };
  next?: string;
}

export const capabilities: Capability[] = [
  { id: 'fullstack', title: 'Full-stack engineering', icon: 'layers', text: 'Whole features, from the screen someone taps to the row it writes. One person holding both ends keeps the contract between them honest.', proof: { label: 'PeerLearn', project: 'peerlearn' } },
  { id: 'backend', title: 'Backend and API development', icon: 'server', text: 'REST and WebSocket services in Node.js, NestJS and FastAPI. Input is validated and ownership checked before any work starts.', proof: { label: 'PeerLearn', project: 'peerlearn' } },
  { id: 'frontend', title: 'Frontend engineering', icon: 'browser', text: 'React and Next.js interfaces in TypeScript, with loading, empty and error states designed in.', proof: { label: 'PeerLearn', project: 'peerlearn' }, next: 'browser tests for larger React apps' },
  { id: 'mobile', title: 'Mobile application development', icon: 'phone', text: 'Native Android in Kotlin, and React Native for both platforms, using cameras, location and secure storage.', proof: { label: 'Ruppy Khata', project: 'ruppy-khata' } },
  { id: 'database', title: 'Database engineering', icon: 'database', text: 'PostgreSQL and MongoDB models, with changes shipped as migrations and access enforced row by row.', proof: { label: 'Ruppy Khata', project: 'ruppy-khata' } },
  { id: 'cloud', title: 'Cloud infrastructure', icon: 'cloud', text: 'AWS servers with encrypted disks and SSH closed to everyone but named addresses.', proof: { label: 'AWS Infrastructure', project: 'aws-infrastructure' } },
  { id: 'devops', title: 'DevOps and CI/CD', icon: 'cycle', text: 'Pipelines that build, scan and release, with probes and alerts watching what they released.', proof: { label: 'Kubernetes Pipeline', project: 'kubernetes-pipeline' }, next: 'clusters with more than one node' },
  { id: 'iac', title: 'Infrastructure as code', icon: 'code', text: 'Terraform creates the machines and hands Ansible its inventory, so a rebuild is two commands.', proof: { label: 'AWS Infrastructure', project: 'aws-infrastructure' }, next: 'shared remote state' },
  { id: 'security', title: 'Application security', icon: 'shield', text: 'Routes closed by default, ownership checks, field allow-lists, rate limits and secret scanning on every push.', proof: { label: 'PeerLearn', project: 'peerlearn' } },
  { id: 'testing', title: 'Software testing', icon: 'flask', text: 'API and regression tests with Jest, pytest and Vitest. A security fix isn’t finished until a test fails without it.', proof: { label: 'PeerLearn', project: 'peerlearn' }, next: 'end-to-end suites' },
];
