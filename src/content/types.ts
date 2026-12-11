// The shape of a project. Astro's type check fails if an entry misses a field, so a case study can't ship half written.
import type { FlowStep } from './practices.ts';

export const categories = ['Full-Stack', 'Backend', 'Mobile', 'Cloud', 'DevOps'] as const;
export type Category = (typeof categories)[number];

/** A real screenshot, or a drawing that the page labels as a diagram so nobody mistakes it for the product. */
export type Visual = { kind: 'screenshot'; file: string; alt: string; caption: string } | { kind: 'diagram'; name: 'infrastructure' | 'geofence' | 'reminder' | 'maze'; caption: string };

export interface CaseStudy {
  overview: string;
  problem: string;
  objectives: string[];
  contribution: string;
  architecture: { text: string; flow: FlowStep[] };
  technologies: { choice: string; reason: string }[];
  implementation: string[];
  data: string[];
  challenges: { title: string; text: string }[];
  security: string[];
  testing: string;
  deployment: string;
  limitations: string[];
  lessons: string[];
  gallery?: Extract<Visual, { kind: 'screenshot' }>[];
}

export interface Project {
  slug: string;
  name: string;
  subtitle: string;
  categories: Category[];
  status: string;
  summary: string;
  problem: string;
  features: string[];
  contribution: string;
  stack: string[];
  visual: Visual;
  /** Public source. Left out on purpose while a repository is being updated; `repositoryNote` then explains it. */
  repository?: string;
  repositoryNote?: string;
  /** The product's own public website, once checked. */
  website?: string;
  caseStudy?: CaseStudy;
}
