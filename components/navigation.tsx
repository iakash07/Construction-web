'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Our Team', href: '#team' },
  { label: 'Contact', href: '#footer' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('Home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string, label: string) => {
    setActive(label);
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-[9000] transition-all duration-500 ${
          scrolled
            ? 'glass-light py-3 shadow-2xl'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo('#hero', 'Home')}
            className="flex items-center gap-3 group magnetic-btn"
          >
            <div className="w-9 h-9 bg-luxury-red rounded-sm flex items-center justify-center text-white font-heading font-bold text-lg group-hover:scale-110 transition-transform duration-300">
              C
            </div>
            <div className="hidden sm:block">
              <div className="font-heading font-semibold text-sm leading-tight tracking-wide text-luxury-black">CRESCENTIA</div>
              <div className="font-body text-[10px] tracking-[0.2em] uppercase text-luxury-black/50">India Ventures</div>
            </div>
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href, link.label)}
                className={`nav-link font-body text-sm tracking-wide transition-colors duration-300 ${
                  active === link.label
                    ? 'text-luxury-black active'
                    : 'text-luxury-black/60 hover:text-luxury-black'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => scrollTo('#footer', 'Contact')}
              className="btn-luxury btn-luxury-red magnetic-btn flex items-center gap-2 text-xs px-6 py-3"
            >
              Talk To Us
              <ArrowUpRight size={14} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden magnetic-btn text-luxury-black"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-[8999] bg-luxury-black flex flex-col justify-center px-8"
          >
            <div className="flex flex-col gap-8">
              {links.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  onClick={() => scrollTo(link.href, link.label)}
                  className="text-left font-heading text-4xl text-white/80 hover:text-white hover:text-luxury-red transition-colors duration-300"
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-12 left-8 text-white/30 text-sm"
            >
              &copy; 2024 Crescentia India Ventures
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
