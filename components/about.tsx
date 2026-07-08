'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Eye, Target, Heart, Shield, Play, ArrowUpRight } from 'lucide-react';

const values = [
  {
    icon: Eye,
    title: 'Vision',
    desc: 'To be a global leader in construction excellence, shaping skylines that stand as testaments to innovation.',
  },
  {
    icon: Target,
    title: 'Mission',
    desc: 'Deliver superior quality construction solutions with integrity, precision, and an unwavering commitment to client satisfaction.',
  },
  {
    icon: Heart,
    title: 'Values',
    desc: 'Integrity, Ownership, Respect, Empathy, and Excellence — the core principles guiding every decision we make.',
  },
  {
    icon: Shield,
    title: 'Commitment',
    desc: 'We build lasting relationships through trust, transparency, and exceptional performance on every project.',
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" ref={ref} className="py-32 bg-white relative overflow-hidden">
      {/* Blueprint BG */}
      <div className="absolute inset-0 blueprint-bg-light opacity-60 pointer-events-none" />
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-gray-50/80 to-transparent pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <motion.div
                initial={{ scale: 1.15 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="w-full h-full"
              >
                <img
                  src="/images/sketch/ChatGPT_Image_Jul_5,_2026,_09_14_21_AM.png"
                  alt="Crescentia Office Interior Sketch"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 to-transparent" />

              {/* Play button overlay */}
              <div className="absolute bottom-8 left-8 flex items-center gap-4">
                <button className="w-14 h-14 bg-luxury-red rounded-full flex items-center justify-center magnetic-btn hover:scale-110 transition-transform duration-300 glow-red">
                  <Play size={18} className="text-white ml-1" fill="white" />
                </button>
                <span className="text-white font-body text-sm tracking-wide">Watch Our Story</span>
              </div>
            </div>

            {/* Floating accent */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -right-6 w-28 h-28 border border-luxury-red/20 rounded-2xl"
            />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-black/5 rounded-xl" />

            {/* Logo watermark */}
            <div className="absolute top-8 left-8 text-white font-heading font-bold text-xl tracking-widest opacity-70">
              CRESCENTIA
              <div className="text-white/40 text-xs tracking-[0.3em] font-body font-normal">INDIA VENTURES</div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 mb-5"
            >
              <div className="w-6 h-px bg-luxury-red" />
              <span className="section-label">About Crescentia</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-heading text-4xl md:text-5xl font-bold text-luxury-black leading-tight mb-6"
            >
              Rooted In Values.
              <br />
              <span className="text-luxury-black/50">Focused On Excellence.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-luxury-black/50 font-body leading-relaxed mb-12 text-base"
            >
              We are Crescentia, driven by a vision to shape spaces that inspire and add value. With strong values and a passion for excellence, we turn ideas into impactful realities — built to last generations.
            </motion.p>

            {/* Values */}
            <div className="space-y-6">
              {values.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 40 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.5 + i * 0.12 }}
                  className="flex items-start gap-5 group"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg border border-luxury-red/30 flex items-center justify-center group-hover:bg-luxury-red/10 group-hover:border-luxury-red transition-all duration-300">
                    <item.icon size={16} className="text-luxury-red" />
                  </div>
                  <div>
                    <div className="text-luxury-black font-body font-semibold text-sm tracking-wide mb-1">{item.title}</div>
                    <div className="text-luxury-black/50 font-body text-sm leading-relaxed">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="mt-12 btn-luxury btn-luxury-outline-dark magnetic-btn group"
              onClick={() => document.querySelector('#team')?.scrollIntoView({ behavior: 'smooth' })}
            >
              More About Us
              <ArrowUpRight size={16} className="group-hover:text-luxury-red transition-colors" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
