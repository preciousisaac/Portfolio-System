import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, WhatsAppIcon } from './Icons';

const socialLinks = [
  { icon: GithubIcon, href: 'https://github.com/preciousisaac', label: 'GitHub' },
  { icon: LinkedinIcon, href: '#', label: 'LinkedIn' },
  { icon: TwitterIcon, href: '#', label: 'Twitter' },
  { icon: WhatsAppIcon, href: '#', label: 'WhatsApp' },
];

const metrics = [
  { value: '5+', label: 'Years Experience' },
  { value: '20+', label: 'Projects Completed' },
  { value: '10+', label: 'Happy Clients' },
  { value: '100%', label: 'Commitment' },
];

export default function Hero() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-[calc(100vh-72px)] pt-[144px] pb-24 px-6 lg:px-12 bg-light-bg dark:bg-dark-bg"
    >
      <div className="max-w-content mx-auto grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-12 items-center">
        {/* Left Column - Text */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0, duration: 0.5, ease: 'easeOut' }}
            className="text-sm font-medium uppercase tracking-[0.08em] text-light-text-secondary dark:text-dark-text-secondary mb-3"
          >
            Hi, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: 'easeOut' }}
            className="text-5xl lg:text-6xl font-bold tracking-[-0.02em] text-light-text dark:text-dark-text leading-[1.1] mb-4"
          >
            Isaac Precious
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
            className="text-xl lg:text-2xl font-normal text-light-text dark:text-dark-text leading-relaxed mb-6"
          >
            A Full-Stack Developer with a strong focus on frontend
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5, ease: 'easeOut' }}
            className="text-base font-normal text-light-text-secondary dark:text-dark-text-secondary leading-[1.7] max-w-[540px] mb-8"
          >
            I build clean, scalable, and user-friendly web interfaces with a strong focus on
            usability, maintainability, and responsive design. My work combines practical engineering
            principles with thoughtful user experiences to create digital products that are both
            functional and effective.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5, ease: 'easeOut' }}
            className="flex flex-wrap gap-4 mb-8"
          >
            <button
              onClick={scrollToProjects}
              className="px-6 py-3 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-md transition-colors duration-200"
            >
              Explore Projects
            </button>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-light-border dark:border-dark-border text-light-text dark:text-dark-text text-sm font-semibold rounded-md hover:bg-light-surface-secondary dark:hover:bg-dark-surface-secondary hover:border-accent transition-all duration-200 flex items-center gap-2"
            >
              <Download size={16} />
              Download CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5, ease: 'easeOut' }}
            className="flex gap-3"
          >
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 flex items-center justify-center border border-light-border dark:border-dark-border rounded-md text-light-text-secondary dark:text-dark-text-secondary hover:border-accent hover:text-accent transition-all duration-200"
              >
                <social.icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right Column - Identity Panel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
          className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-lg p-8 relative overflow-hidden"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(139,115,85,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(139,115,85,0.03) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        >
          {/* Top Section */}
          <div className="text-center pb-6 border-b border-light-border dark:border-dark-border">
            <span className="text-5xl font-bold text-accent">CT</span>
            <p className="mt-3 text-sm font-semibold tracking-[0.1em] uppercase text-light-text dark:text-dark-text">
              ChampTech
            </p>
            <p className="mt-1 text-xs font-normal text-light-text-secondary dark:text-dark-text-secondary">
              Developer Identity
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 py-6">
            {metrics.map((metric, i) => (
              <div
                key={metric.label}
                className={`text-center py-4 ${
                  i % 2 === 0 ? 'border-r border-light-border/50 dark:border-dark-border/50' : ''
                } ${i < 2 ? 'border-b border-light-border/50 dark:border-dark-border/50' : ''}`}
              >
                <p className="text-4xl font-bold text-light-text dark:text-dark-text tracking-[-0.02em]">
                  {metric.value}
                </p>
                <p className="mt-1 text-[13px] font-normal uppercase tracking-[0.02em] text-light-text-secondary dark:text-dark-text-secondary">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom decorative line */}
          <div className="flex justify-center pt-2">
            <div className="w-8 h-0.5 bg-accent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
