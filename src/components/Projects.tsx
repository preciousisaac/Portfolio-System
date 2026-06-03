import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';
import { useInView } from '../hooks/useInView';
import { projects } from '../data/projects';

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

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const standard = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 lg:py-32 px-6 lg:px-12 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-content mx-auto">
        <FadeIn>
          <div className="mb-12">
            <h2 className="text-[32px] font-bold leading-tight tracking-[-0.01em] text-light-text dark:text-dark-text mb-2">
              Projects
            </h2>
            <div className="w-12 h-0.5 bg-accent" />
          </div>
        </FadeIn>

        {/* Featured Project */}
        {featured && (
          <FadeIn delay={0.1}>
            <div className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-lg overflow-hidden mb-8">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <a
                  href={featured.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block aspect-video lg:aspect-auto overflow-hidden"
                >
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </a>
                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <span className="inline-block self-start px-3 py-1 text-xs font-semibold text-accent bg-accent/15 rounded mb-4">
                    Featured
                  </span>
                  <h3 className="text-2xl font-bold text-light-text dark:text-dark-text mb-3">
                    {featured.title}
                  </h3>
                  <p className="text-base font-normal text-light-text-secondary dark:text-dark-text-secondary leading-relaxed mb-4">
                    {featured.description}
                  </p>
                  <p className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-6">
                    {featured.tech.join(', ')}
                  </p>
                  <div className="flex gap-4">
                    <a
                      href={featured.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 border border-light-border dark:border-dark-border text-light-text dark:text-dark-text text-sm font-semibold rounded-md hover:bg-light-surface-secondary dark:hover:bg-dark-surface-secondary hover:border-accent transition-all duration-200"
                    >
                      <GithubIcon size={16} />
                      GitHub
                    </a>
                    <a
                      href={featured.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-md transition-colors duration-200"
                    >
                      <ExternalLink size={16} />
                      Live Site
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        )}

        {/* Standard Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {standard.map((project, i) => (
            <FadeIn key={project.id} delay={(i + 2) * 0.1}>
              <div className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-lg overflow-hidden group hover:border-accent/50 transition-colors duration-200 h-full flex flex-col">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block aspect-[16/10] overflow-hidden"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </a>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-light-text dark:text-dark-text mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm font-normal text-light-text-secondary dark:text-dark-text-secondary leading-relaxed mb-3 flex-1">
                    {project.description}
                  </p>
                  <p className="text-[13px] font-medium text-light-text-secondary dark:text-dark-text-secondary mb-4">
                    {project.tech.join(', ')}
                  </p>
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary hover:text-accent transition-colors duration-200"
                    >
                      <GithubIcon size={14} />
                      Code
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary hover:text-accent transition-colors duration-200"
                    >
                      <ExternalLink size={14} />
                      Live
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* GitHub Footer */}
        <FadeIn delay={0.7}>
          <div className="mt-12 text-center">
            <a
              href="https://github.com/preciousisaac"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              <GithubIcon size={16} />
              More projects available on GitHub
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
