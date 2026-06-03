export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  image: string;
  github: string;
  live: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Sweet Fragrance Ltd',
    description: 'Transportation and Automotive Services platform focused on vehicle rental and logistics solutions.',
    tech: ['React', 'Tailwind CSS', 'Node.js'],
    image: '/assets/projects/project1.png',
    github: 'https://github.com/preciousisaac',
    live: 'https://sweet-fragrance-ltd.vercel.app/',
    featured: true,
  },
  {
    id: 2,
    title: 'La Class Kitchen',
    description: 'A modern digital presence for a growing food business, featuring elegant design and user-focused navigation.',
    tech: ['React', 'Tailwind CSS'],
    image: '/assets/projects/project2.jpg',
    github: 'https://github.com/preciousisaac',
    live: '#',
  },
  {
    id: 3,
    title: 'IC Structures Ltd',
    description: 'Professional engineering company website with improved content organization and responsive layouts.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/assets/projects/project3.jpg',
    github: 'https://github.com/preciousisaac',
    live: '#',
  },
  {
    id: 4,
    title: 'Savic Graphics Pvt Ltd',
    description: 'Corporate interface design with reusable UI systems and consistent digital experiences.',
    tech: ['React', 'CSS'],
    image: '/assets/projects/project4.jpg',
    github: 'https://github.com/preciousisaac',
    live: '#',
  },
  {
    id: 5,
    title: 'Portfolio System',
    description: 'A clean portfolio management system with dynamic content and responsive design patterns.',
    tech: ['React', 'Tailwind CSS'],
    image: '/assets/projects/project5.jpg',
    github: 'https://github.com/preciousisaac',
    live: '#',
  },
  {
    id: 6,
    title: 'Business Landing Platform',
    description: 'Modern landing platform with conversion-focused design and smooth user interactions.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/assets/projects/project6.jpg',
    github: 'https://github.com/preciousisaac',
    live: '#',
  },
];
