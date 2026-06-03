import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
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

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 px-6 lg:px-12 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-content mx-auto grid grid-cols-1 lg:grid-cols-[40%_60%] gap-12 lg:gap-16 items-center">
        {/* Profile Image */}
        <FadeIn>
          <div className="flex justify-center lg:justify-start">
            <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-lg overflow-hidden border border-light-border dark:border-dark-border">
              <img
                src="/assets/champion-porth.jpg"
                alt="Isaac Precious Ikenna"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </FadeIn>

        {/* Text Content */}
        <div>
          <FadeIn delay={0.1}>
            <h2 className="text-[32px] font-bold leading-tight tracking-[-0.01em] text-light-text dark:text-dark-text mb-2">
              About Me
            </h2>
            <div className="w-12 h-0.5 bg-accent mb-8" />
          </FadeIn>

          <FadeIn delay={0.15}>
            <h3 className="text-2xl font-semibold text-light-text dark:text-dark-text mb-4">
              Isaac Precious Ikenna
            </h3>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="space-y-4 mb-6">
              <p className="text-base font-normal text-light-text-secondary dark:text-dark-text-secondary leading-[1.7]">
                I'm a frontend-focused full-stack developer with a passion for building responsive
                interfaces and maintainable code. I believe that great software is built at the
                intersection of clean architecture and thoughtful user experience.
              </p>
              <p className="text-base font-normal text-light-text-secondary dark:text-dark-text-secondary leading-[1.7]">
                Every project I take on is an opportunity to create something that not only works well
                but feels right to use. I focus on writing code that's easy to understand, extend, and
                maintain — because the best solutions are the ones that stand the test of time.
              </p>
              <p className="text-base font-normal text-light-text-secondary dark:text-dark-text-secondary leading-[1.7]">
                ChampTech stands for Champion Technology — a reflection of my commitment to delivering
                work that champions quality, usability, and innovation. Whether it's a complex web
                application or a simple landing page, I bring the same level of care and attention to
                detail.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-light-border dark:border-dark-border text-light-text dark:text-dark-text text-sm font-semibold rounded-md hover:bg-light-surface-secondary dark:hover:bg-dark-surface-secondary hover:border-accent transition-all duration-200"
            >
              <Download size={16} />
              Download CV
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
