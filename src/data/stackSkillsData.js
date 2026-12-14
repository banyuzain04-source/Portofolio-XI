import {
  Braces,
  Code2,
  Database,
  GitBranch,
  Server,
  Wrench,
} from 'lucide-react';

export const STACK_CATEGORIES = [
  {
    id: 'frontend',
    number: '01',
    title: 'Frontend',
    icon: Code2,
    accent: '#F6C8A8',
    description: 'The building blocks I use to create clear, responsive web interfaces.',
    technologies: [
      { name: 'HTML', logo: 'html5/html5-original.svg' },
      { name: 'CSS', logo: 'css3/css3-original.svg' },
      { name: 'JavaScript', logo: 'javascript/javascript-original.svg' },
      { name: 'Chart.js', logo: 'chartjs/chartjs-original.svg' },
    ],
  },
  {
    id: 'backend',
    number: '02',
    title: 'Backend',
    icon: Server,
    accent: '#BFD9C4',
    description: 'Tools for building application logic and server-side features.',
    technologies: [
      { name: 'Python', logo: 'python/python-original.svg' },
      { name: 'Django', logo: 'django/django-plain.svg' },
      { name: 'Node.js', logo: 'nodejs/nodejs-original.svg' },
    ],
  },
  {
    id: 'framework-tools',
    number: '03',
    title: 'Framework & Tools',
    icon: Wrench,
    accent: '#C9D1F2',
    description: 'Frameworks and tools used to build and style web projects.',
    technologies: [
      { name: 'React', logo: 'react/react-original.svg' },
      { name: 'Vite', logo: 'vitejs/vitejs-original.svg' },
      { name: 'Tailwind CSS', logo: 'tailwindcss/tailwindcss-original.svg' },
      { name: 'Bootstrap', logo: 'bootstrap/bootstrap-original.svg' },
    ],
  },
  {
    id: 'data-api',
    number: '04',
    title: 'Data & API',
    icon: Database,
    accent: '#BDE0E8',
    description: 'Databases and APIs for storing, organizing, and exchanging data.',
    technologies: [
      { name: 'PostgreSQL', logo: 'postgresql/postgresql-original.svg' },
      { name: 'MySQL', logo: 'mysql/mysql-original.svg' },
      { name: 'API', icon: Braces },
    ],
  },
  {
    id: 'integration',
    number: '05',
    title: 'Integration',
    icon: GitBranch,
    accent: '#E8C8DF',
    description: 'Version control tools for tracking work and collaborating on code.',
    technologies: [
      { name: 'Git', logo: 'git/git-original.svg' },
      { name: 'GitHub', logo: 'github/github-original.svg' },
    ],
  },
];
