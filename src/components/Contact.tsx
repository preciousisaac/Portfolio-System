import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send } from 'lucide-react';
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

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 lg:py-32 px-6 lg:px-12 bg-light-surface dark:bg-dark-surface">
      <div className="max-w-content mx-auto">
        <FadeIn>
          <div className="text-center mb-4">
            <h2 className="text-[32px] font-bold leading-tight tracking-[-0.01em] text-light-text dark:text-dark-text mb-2">
              Get In Touch
            </h2>
            <div className="w-12 h-0.5 bg-accent mx-auto" />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="text-center text-lg font-normal text-light-text-secondary dark:text-dark-text-secondary mb-12">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16">
          {/* Contact Form */}
          <FadeIn delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-md text-base font-normal text-light-text dark:text-dark-text placeholder:text-light-text-secondary/50 dark:placeholder:text-dark-text-secondary/50 focus:border-accent focus:outline-none transition-colors duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-md text-base font-normal text-light-text dark:text-dark-text placeholder:text-light-text-secondary/50 dark:placeholder:text-dark-text-secondary/50 focus:border-accent focus:outline-none transition-colors duration-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-1.5">
                  Message
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Your message..."
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-md text-base font-normal text-light-text dark:text-dark-text placeholder:text-light-text-secondary/50 dark:placeholder:text-dark-text-secondary/50 focus:border-accent focus:outline-none transition-colors duration-200 resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-md transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </FadeIn>

          {/* Contact Info */}
          <FadeIn delay={0.3}>
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Mail size={20} className="text-accent" />
                  <span className="text-sm font-medium uppercase text-light-text-secondary dark:text-dark-text-secondary">
                    Email
                  </span>
                </div>
                <p className="text-base font-normal text-light-text dark:text-dark-text pl-8">
                  isaacpreciouschampion@gmail.com
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Phone size={20} className="text-accent" />
                  <span className="text-sm font-medium uppercase text-light-text-secondary dark:text-dark-text-secondary">
                    Phone
                  </span>
                </div>
                <p className="text-base font-normal text-light-text dark:text-dark-text pl-8">
                  09014699284
                </p>
              </div>

              <div className="pl-8 pt-2">
                <a
                  href="mailto:isaacpreciouschampion@gmail.com"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-md transition-colors duration-200"
                >
                  <Mail size={16} />
                  Send Email
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
