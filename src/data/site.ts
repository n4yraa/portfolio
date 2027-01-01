export interface ExperienceItem {
  company: string;
  role: string;
  start: string;
  end: string;
  location: string;
  current?: boolean;
  href?: string;
}

export const profile = {
  name: 'Aaryan Paneru',
  role: 'Web Developer · Designer · Learner',
  email: 'aaryan.paneru84@gmail.com',
  tagline: 'Love to build things for the web and write about the journey.',
};

export const experience: ExperienceItem[] = [
  {
    company: 'Freelance',
    role: 'Web Developer',
    start: '2025',
    end: 'Present',
    location: 'Nepal (Remote)',
    current: true,
  },
  {
    company: 'Class Project',
    role: 'Web Design & Development',
    start: '2024',
    end: '2024',
    location: 'Nepal',
  },
  {
    company: 'Personal Projects',
    role: 'Builder & Learner',
    start: '2024',
    end: '2024',
    location: 'Nepal',
  },
];

export const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'Astro',
  'Node.js',
  'UI design',
  'Writing',
];
