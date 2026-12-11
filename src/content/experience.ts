// Work history and education. This repository is public, so only roles approved for publication belong here:
// a commented-out or "hidden" entry would still be readable by anyone.

export interface Role {
  title: string;
  organisation: string;
  period: string;
  summary: string;
  contributions: string[];
  stack: string[];
  relevance: string;
  current?: boolean;
}

export const roles: Role[] = [
  {
    title: 'Innovation Engineer',
    organisation: 'Career Plan B',
    period: 'Jul 2026 – Present',
    current: true,
    summary: 'Build and maintain business software, owning some applications and co-building others with a teammate.',
    contributions: [
      'Build full-stack features end to end, with React and Next.js interfaces on NestJS and FastAPI services.',
      'Design REST APIs and PostgreSQL data models, and ship schema changes as Prisma and Alembic migrations.',
      'Implement sign-in, role-based access and input validation, with every permission enforced on the server.',
      'Integrate third-party services, including payment providers, through secure webhooks.',
      'Set up CI/CD with Docker, Nginx and GitHub Actions, delivering container images to AWS.',
      'Write Jest and pytest suites that cover business rules, concurrency and security.',
    ],
    stack: ['TypeScript', 'Python', 'Next.js', 'NestJS', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS EC2 and ECR', 'GitHub Actions'],
    relevance: 'Full-stack delivery, backend systems and cloud deployment',
  },
  {
    title: 'Full Stack Team Lead Intern',
    organisation: 'SMARANAI.IN',
    period: 'Sep 2025 – Dec 2025',
    summary: 'Led a six-developer intern team building an exam practice platform for Class 10 and 12 students.',
    contributions: [
      'Assigned tasks, tested the team’s work and reviewed its code.',
      'Designed the Node.js and MongoDB REST APIs for concurrent timed mock exams and score tracking.',
      'Created the React student dashboard for taking practice tests and viewing score history.',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'REST APIs'],
    relevance: 'Technical leadership and API design',
  },
  {
    title: 'Full Stack Web Development Intern',
    organisation: 'EDU-VERSITY (Ex Tech Digital)',
    period: 'Aug 2024 – Sep 2024',
    summary: 'Worked on a course management portal in an Agile team.',
    contributions: [
      'Developed the responsive portal in React, Node.js, MongoDB and Tailwind CSS.',
      'Added JWT sign-in and role-based access control to the Node.js REST APIs.',
      'Deployed the frontend to Vercel.',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'JWT', 'Tailwind CSS', 'Vercel'],
    relevance: 'Secure APIs and end-to-end features',
  },
];

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  institution: 'Lovely Professional University',
  period: 'Aug 2022 – May 2026',
  grade: 'CGPA 7.59',
};
