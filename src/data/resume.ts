export type ExperienceItem = {
  key: 'experience4' | 'experience1' | 'experience3' | 'experience2';
  logo?: string;
  logoDark?: string;
};

export type ProjectItem = {
  key: 'project1' | 'project5' | 'project2' | 'project3' | 'project4';
  logo: string;
  githubUrl?: string;
  demoUrl?: string;
};

export type SkillGroup = {
  key: 'frontend' | 'backend' | 'qaAndTesting' | 'devopsAndCloud' | 'designPatterns';
  items: { label?: string; translationKey?: string }[];
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    key: 'experience4',
    logo: '/logos/SOIL_LOGO.webp',
    logoDark: '/logos/SOIL_LOGO_DARK.webp',
  },
  { key: 'experience1', logo: '/logos/VBL_LOGO_2.png' },
  { key: 'experience3' },
  { key: 'experience2', logo: '/logos/WG_LOGO.jpg' },
];

export const PROJECTS: ProjectItem[] = [
  {
    key: 'project1',
    logo: '/logos/PIXELFORGE_LOGO.jpg',
    githubUrl: 'https://github.com/Frombull/PixelForge',
    demoUrl: 'https://pixelforge3d.com.br',
  },
  {
    key: 'project5',
    logo: '/logos/GROOVETREE_LOGO.jpg',
    githubUrl: 'https://github.com/Frombull/Groovetree',
    demoUrl: 'https://groovetr.ee',
  },
  {
    key: 'project2',
    logo: '/logos/ETE_LOGO.jpg',
    githubUrl: 'https://github.com/Frombull',
  },
  {
    key: 'project3',
    logo: '/logos/ETE_LOGO.jpg',
    githubUrl: 'https://github.com/Frombull',
  },
  {
    key: 'project4',
    logo: '/logos/ETE_LOGO.jpg',
    githubUrl: 'https://github.com/Frombull',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    key: 'frontend',
    items: [
      { label: 'Blazor' },
      { label: 'React' },
      { label: 'Next.js' },
      { label: 'Tailwind CSS' },
      { label: 'JavaScript' },
      { label: 'TypeScript' },
    ],
  },
  {
    key: 'backend',
    items: [
      { label: 'C#' },
      { label: 'NestJS' },
      { label: 'Node.js' },
      { label: 'PostgreSQL' },
      { label: 'Prisma' },
      { label: 'EF Core' },
      { label: 'RabbitMQ' },
      { label: 'ABP Framework' },
      { label: 'Python' },
      { label: 'SQL Server' },
    ],
  },
  {
    key: 'qaAndTesting',
    items: [
      { translationKey: 'skills.unitTesting' },
      { label: 'Cypress' },
      { label: 'Postman' },
      { label: 'Selenium' },
    ],
  },
  {
    key: 'devopsAndCloud',
    items: [
      { label: 'AWS' },
      { label: 'Terraform' },
      { label: 'Docker' },
      { label: 'GitHub Actions' },
      { label: 'Azure' },
    ],
  },
  {
    key: 'designPatterns',
    items: [
      { label: 'DDD' },
      { label: 'Clean Architecture' },
      { label: 'MVC' },
      { label: 'RESTful APIs' },
      { label: 'MQTT' },
      { label: 'Scrum/Kanban' },
      { label: 'Git' },
    ],
  },
];

export const EDUCATIONS = ['education1', 'education2'] as const;
export const CERTIFICATES = ['certificate1', 'certificate2'] as const;
