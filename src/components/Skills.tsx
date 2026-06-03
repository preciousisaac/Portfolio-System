import { motion } from 'framer-motion';
import { Code2, TrendingUp, Compass } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const skillGroups = [
  {
    title: 'Core Frontend',
    icon: Code2,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Growing Expertise',
    icon: TrendingUp,
    skills: ['Next.js', 'TypeScript'],
  },
  {
    title: 'Currently Exploring',
    icon: Compass,
    skills: ['Node.js', 'Python', 'MongoDB'],
  },
];

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 lg:py-32 px-6 lg:px-12 bg-light-surface dark:bg-dark-surface">
      <div className="max-w-content mx-auto">
        <FadeIn>
          <div className="mb-12">
            <h2 className="text-[32px] font-bold leading-tight tracking-[-0.01em] text-light-text dark:text-dark-text mb-2">
              Skills
            </h2>
            <div className="w-12 h-0.5 bg-accent" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillGroups.map((group, groupIndex) => (
            <FadeIn key={group.title} delay={(groupIndex + 1) * 0.15}>
              <div className="bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-5">
                  <group.icon size={20} className="text-accent" />
                  <h3 className="text-xl font-semibold text-light-text dark:text-dark-text">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-light-surface-secondary dark:bg-dark-surface-secondary border border-light-border dark:border-dark-border rounded text-sm font-medium text-light-text dark:text-dark-text"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
