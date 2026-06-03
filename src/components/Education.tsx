import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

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

export default function Education() {
  return (
    <section id="education" className="py-24 lg:py-32 px-6 lg:px-12 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-content mx-auto">
        <FadeIn>
          <div className="mb-12">
            <h2 className="text-[32px] font-bold leading-tight tracking-[-0.01em] text-light-text dark:text-dark-text mb-2">
              Education
            </h2>
            <div className="w-12 h-0.5 bg-accent" />
          </div>
        </FadeIn>

        <div className="space-y-8">
          {/* NIIT */}
          <FadeIn delay={0.15}>
            <div className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-lg p-8">
              <h3 className="text-xl font-semibold text-light-text dark:text-dark-text">
                Professional Diploma in Information Technology
                <span className="font-normal text-light-text-secondary dark:text-dark-text-secondary">
                  {' '}
                  (Software Engineering)
                </span>
              </h3>
              <p className="text-base font-medium text-light-text dark:text-dark-text mt-2">
                National Institute of Information Technology (NIIT)
              </p>
              <p className="text-sm font-normal text-light-text-secondary dark:text-dark-text-secondary mt-1">
                Lagos, Nigeria
              </p>
              <p className="text-sm font-normal text-light-text-secondary dark:text-dark-text-secondary mt-1">
                2021 – 2023
              </p>
              <p className="text-sm font-medium text-accent mt-2">GPA: 3.0 / 4.0</p>
            </div>
          </FadeIn>

          {/* Additional Study */}
          <FadeIn delay={0.3}>
            <div className="bg-light-surface dark:bg-dark-surface border border-light-border/70 dark:border-dark-border/70 rounded-lg p-8">
              <h3 className="text-xl font-semibold text-light-text dark:text-dark-text">
                MMS Mastermind Software Engineering Series
              </h3>
              <p className="text-base font-normal text-light-text-secondary dark:text-dark-text-secondary mt-2">
                Full-Stack Development (Frontend Specialization)
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
