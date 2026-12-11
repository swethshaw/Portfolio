// The technology list, grouped the way an engineer would look for it. `icon` is a simple-icons name;
// items without one get a plain line icon (names starting with @, drawn in src/lib/icons.ts).
// `projectOnly` marks what has been used in personal projects but not yet at work, so neither is overstated.
// `broad` marks practices rather than tools; the one-page résumé leaves them out.
// There are deliberately no percentages: they can't be measured and say nothing a project doesn't.

export interface Skill { name: string; icon: string; projectOnly?: boolean; broad?: boolean }
export interface SkillGroup { name: string; note: string; skills: Skill[] }

export const skillGroups: SkillGroup[] = [
  {
    name: 'Languages',
    note: 'TypeScript first, Python where it fits',
    skills: [
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Python', icon: 'python' },
      { name: 'Kotlin', projectOnly: true, icon: 'kotlin' },
      { name: 'SQL', icon: '@database' },
    ],
  },
  {
    name: 'Frontend',
    note: 'Interfaces that are typed and responsive',
    skills: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextdotjs' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
    ],
  },
  {
    name: 'Backend',
    note: 'APIs with clear rules about who may do what',
    skills: [
      { name: 'Node.js', icon: 'nodedotjs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'REST APIs', icon: '@flow' },
      { name: 'WebSockets', projectOnly: true, icon: 'socketdotio' },
      { name: 'JWT', icon: 'jsonwebtokens' },
      { name: 'OAuth 2.0', projectOnly: true, icon: '@shield' },
    ],
  },
  {
    name: 'Mobile',
    note: 'Cross-platform, and native Android',
    skills: [
      { name: 'React Native', projectOnly: true, icon: 'react' },
      { name: 'Expo', projectOnly: true, icon: 'expo' },
      { name: 'Redux', projectOnly: true, icon: 'redux' },
      { name: 'Jetpack Compose', projectOnly: true, icon: 'jetpackcompose' },
    ],
  },
  {
    name: 'Databases and ORM',
    note: 'Schemas that change through migrations',
    skills: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Redis', projectOnly: true, icon: 'redis' },
      { name: 'Supabase', projectOnly: true, icon: 'supabase' },
      { name: 'Firebase', projectOnly: true, icon: 'firebase' },
      { name: 'Prisma ORM', icon: 'prisma' },
      { name: 'Alembic', icon: '@migrate' },
    ],
  },
  {
    name: 'Cloud and infrastructure',
    note: 'Servers and clusters described in code',
    skills: [
      { name: 'AWS', icon: 'amazonwebservices' },
      { name: 'Amazon EC2', icon: 'amazonec2' },
      { name: 'Amazon ECR', icon: '@box' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Docker Compose', icon: 'docker' },
      { name: 'Kubernetes', projectOnly: true, icon: 'kubernetes' },
      { name: 'Terraform', projectOnly: true, icon: 'terraform' },
      { name: 'Ansible', projectOnly: true, icon: 'ansible' },
      { name: 'Nginx', icon: 'nginx' },
      { name: 'PM2', icon: '@server' },
      { name: 'Linux', icon: 'linux' },
      { name: 'Vercel', icon: 'vercel' },
    ],
  },
  {
    name: 'DevOps and quality',
    note: 'Every change built and tested the same way',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'GitHub Actions', icon: 'githubactions' },
      { name: 'CI/CD', icon: '@cycle' },
      { name: 'Jest', icon: 'jest' },
      { name: 'pytest', icon: 'pytest' },
      { name: 'Postman', projectOnly: true, icon: 'postman' },
      { name: 'Puppeteer', projectOnly: true, icon: 'puppeteer' },
      { name: 'Automated testing', broad: true, icon: '@flask' },
      { name: 'Application security', broad: true, icon: '@shield' },
    ],
  },
];
