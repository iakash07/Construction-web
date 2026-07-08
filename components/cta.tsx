'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/sketch/ChatGPT_Image_Jul_5,_2026,_09_21_19_AM.png"
          alt="Construction site sketch"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-luxury-black/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-black/60 to-luxury-black/40" />
      </div>

      {/* Animated gradient overlay */}
      <motion.div
        animate={{
          background: [
            'radial-gradient(ellipse at 30% 50%, rgba(214,40,40,0.15) 0%, transparent 60%)',
            'radial-gradient(ellipse at 70% 50%, rgba(214,40,40,0.15) 0%, transparent 60%)',
            'radial-gradient(ellipse at 30% 50%, rgba(214,40,40,0.15) 0%, transparent 60%)',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="w-8 h-px bg-luxury-red" />
          <span className="section-label">Let&apos;s Build Together</span>
          <div className="w-8 h-px bg-luxury-red" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8 max-w-4xl mx-auto"
        >
          Let&apos;s Build Something{' '}
          <span className="text-luxury-red">Extraordinary.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/50 font-body text-lg max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Partner with India&apos;s most trusted construction company. Your vision, our expertise — together we create legacies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => document.querySelector('#footer')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-luxury btn-luxury-red magnetic-btn group text-sm px-10 py-4"
          >
            Schedule Consultation
            <motion.div
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowUpRight size={16} />
            </motion.div>
          </button>
          <button
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-luxury btn-luxury-outline magnetic-btn group text-sm px-10 py-4"
          >
            View Our Projects
            <ArrowUpRight size={16} className="group-hover:text-luxury-red transition-colors" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
