export interface ExperienceItem {
  id: number;
  company: string;
  role: string;
  industry?: string;
  period: string;
  achievements: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    company: 'Sweet Fragrance Ltd',
    role: 'Frontend Developer & Digital Solutions Consultant',
    industry: 'Transportation & Automotive Services',
    period: '2024 – Present',
    achievements: [
      'Designed and developed a modern web platform for vehicle rental and logistics services',
      'Improved online visibility and service presentation',
      'Built scalable and responsive frontend interfaces',
      'Enhanced user experience through intuitive design and structured content',
    ],
  },
  {
    id: 2,
    company: 'La Class Kitchen',
    role: 'Freelance Web Developer',
    period: '2023 – 2024',
    achievements: [
      'Designed and developed a modern digital presence for a growing food business',
      'Improved customer engagement through user-focused design',
      'Built responsive and accessible interfaces',
    ],
  },
  {
    id: 3,
    company: 'Savic Graphics Pvt Ltd',
    role: 'Web Developer / Graphic Designer',
    period: '2021 – 2023',
    achievements: [
      'Designed and developed responsive corporate interfaces',
      'Built reusable UI systems',
      'Improved consistency across digital experiences',
    ],
  },
  {
    id: 4,
    company: 'IC Structures Ltd',
    role: 'Frontend Developer',
    period: '2019 – 2021',
    achievements: [
      'Developed professional engineering company website',
      'Improved content organization and user navigation',
      'Built responsive layouts across devices',
    ],
  },
];
