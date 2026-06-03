import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { experiences } from '../data/experience';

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

export default function Experience() {
  return (
    <section id="experience" className="py-24 lg:py-32 px-6 lg:px-12 bg-light-surface dark:bg-dark-surface">
      <div className="max-w-content mx-auto">
        <FadeIn>
          <div className="mb-12">
            <h2 className="text-[32px] font-bold leading-tight tracking-[-0.01em] text-light-text dark:text-dark-text mb-2">
              Experience
            </h2>
            <div className="w-12 h-0.5 bg-accent" />
          </div>
        </FadeIn>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-[120px] top-0 bottom-0 w-px bg-light-border dark:bg-dark-border" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <FadeIn key={exp.id} delay={(i + 1) * 0.15}>
                <div className="relative grid grid-cols-1 md:grid-cols-[120px_1fr] gap-4 md:gap-8">
                  {/* Date */}
                  <div className="md:text-right pt-1">
                    <span className="text-sm font-medium uppercase tracking-[0.02em] text-light-text-secondary dark:text-dark-text-secondary">
                      {exp.period}
                    </span>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-4 md:left-[120px] top-2 w-2.5 h-2.5 bg-accent rounded-full border-2 border-light-surface dark:border-dark-surface -translate-x-1/2" />

                  {/* Content */}
                  <div className="pl-10 md:pl-8">
                    <h3 className="text-xl font-semibold text-light-text dark:text-dark-text">
                      {exp.company}
                    </h3>
                    <p className="text-base font-medium text-light-text-secondary dark:text-dark-text-secondary mt-1">
                      {exp.role}
                    </p>
                    {exp.industry && (
                      <p className="text-sm font-normal text-light-text-secondary dark:text-dark-text-secondary italic mt-0.5">
                        {exp.industry}
                      </p>
                    )}
                    <ul className="mt-3 space-y-2">
                      {exp.achievements.map((achievement, j) => (
                        <li
                          key={j}
                          className="text-sm font-normal text-light-text-secondary dark:text-dark-text-secondary leading-relaxed pl-5 relative"
                        >
                          <span className="absolute left-0 top-[7px] w-1 h-1 rounded-full bg-accent" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
