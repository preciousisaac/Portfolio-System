import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon, TwitterIcon, WhatsAppIcon } from './Icons';
import { useInView } from '../hooks/useInView';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const connectLinks = [
  { label: 'GitHub', href: 'https://github.com/preciousisaac' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Twitter / X', href: '#' },
  { label: 'WhatsApp', href: '#' },
];

const socialLinks = [
  { icon: GithubIcon, href: 'https://github.com/preciousisaac', label: 'GitHub' },
  { icon: LinkedinIcon, href: '#', label: 'LinkedIn' },
  { icon: TwitterIcon, href: '#', label: 'Twitter' },
  { icon: WhatsAppIcon, href: '#', label: 'WhatsApp' },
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

export default function Footer() {
  const handleLinkClick = (href: string) => {
    if (href.startsWith('#')) {
      const el = document.getElementById(href.slice(1));
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-[#EBEBE8] dark:bg-[#0A0C10] border-t border-light-border dark:border-dark-border">
      <div className="max-w-content mx-auto px-6 lg:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <FadeIn>
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-5 h-5 relative">
                  <div className="absolute inset-0 border-2 border-accent rounded-sm" />
                  <div className="absolute inset-[3px] border-2 border-accent rounded-sm opacity-60" />
                </div>
                <span className="text-[15px] font-semibold tracking-[0.05em] text-light-text dark:text-dark-text">
                  CHAMPTECH
                </span>
              </div>
              <p className="text-sm font-normal text-light-text-secondary dark:text-dark-text-secondary leading-relaxed max-w-[280px]">
                Frontend-focused full-stack development. Building clean, scalable, and user-friendly
                web experiences.
              </p>
            </div>
          </FadeIn>

          {/* Navigation Column */}
          <FadeIn delay={0.1}>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.05em] text-light-text dark:text-dark-text mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-sm font-normal text-light-text-secondary dark:text-dark-text-secondary hover:text-light-text dark:hover:text-dark-text transition-colors duration-200"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Connect Column */}
          <FadeIn delay={0.2}>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.05em] text-light-text dark:text-dark-text mb-4">
                Connect
              </h4>
              <ul className="space-y-2.5">
                {connectLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-normal text-light-text-secondary dark:text-dark-text-secondary hover:text-light-text dark:hover:text-dark-text transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Social Column */}
          <FadeIn delay={0.3}>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.05em] text-light-text dark:text-dark-text mb-4">
                Follow
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 flex items-center justify-center border border-light-border dark:border-dark-border rounded-md text-light-text-secondary dark:text-dark-text-secondary hover:border-accent hover:text-accent transition-all duration-200"
                  >
                    <social.icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Copyright */}
        <FadeIn delay={0.4}>
          <div className="mt-12 pt-6 border-t border-light-border dark:border-dark-border text-center">
            <p className="text-[13px] font-normal text-light-text-secondary/70 dark:text-dark-text-secondary/70">
              &copy; {new Date().getFullYear()} Isaac Precious Ikenna. All rights reserved.
            </p>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
