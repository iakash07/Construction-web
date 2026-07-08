'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Factory, Building2, Home, Landmark } from 'lucide-react';

const categories = [
  { icon: Factory, label: 'Industrial' },
  { icon: Building2, label: 'Commercial' },
  { icon: Home, label: 'Residential' },
  { icon: Landmark, label: 'Institutional' },
];

const projectPhotos = [
  '/images/sketch/ChatGPT_Image_Jul_5,_2026,_09_14_21_AM.png',
  '/images/sketch/ChatGPT_Image_Jul_5,_2026,_09_21_19_AM.png',
  '/images/sketch/WhatsApp_Image_2026-07-03_at_12.14.39_PM.jpeg',
  '/images/sketch/WhatsApp_Image_2026-07-03_at_12.14.40_PM_(3).jpeg',
  '/images/banner/ChatGPT_Image_Jul_5,_2026,_08_55_41_AM.png',
  '/images/sketch/ChatGPT_Image_Jul_5,_2026,_09_21_19_AM.png',
  '/images/sketch/WhatsApp_Image_2026-07-03_at_12.14.39_PM.jpeg',
  '/images/sketch/ChatGPT_Image_Jul_5,_2026,_09_14_21_AM.png',
];

const clients = [
  { name: 'MRG', sub: 'Spaces For Life' },
  { name: 'Adani', sub: '' },
  { name: 'Thapar', sub: 'University' },
  { name: 'Any Complete', sub: 'Pvt. Ltd.' },
  { name: 'HLP', sub: 'Galleria' },
];

function PanelHeading({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <div className="flex-1 h-px bg-luxury-black/10" />
      <h3 className="font-heading text-xl md:text-2xl font-semibold text-luxury-black whitespace-nowrap">
        {title}
      </h3>
      <div className="flex-1 h-px bg-luxury-black/10" />
    </div>
  );
}

export default function ProjectManagement() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="project-management"
      ref={ref}
      className="py-32 bg-[#F7F4EF] relative overflow-hidden"
    >
      <div className="absolute inset-0 blueprint-bg-light opacity-40 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
        {/* Intro */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-6 h-px bg-luxury-gold" />
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-luxury-gold font-body">
                Project Management
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-heading text-4xl md:text-5xl font-bold text-luxury-black leading-tight mb-6"
            >
              Building Ideas.
              <br />
              Managing Excellence.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-luxury-black/70 font-body text-base md:text-lg leading-relaxed"
            >
              At Crescentia,{' '}
              <span className="text-luxury-gold font-medium">design &amp; project management</span>{' '}
              go hand in hand. From concept to completion,{' '}
              <span className="text-luxury-gold font-medium">we manage cost, time, and quality</span>{' '}
              with precision — delivering{' '}
              <span className="text-luxury-gold font-medium">spaces that truly inspire</span>.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-xl border border-luxury-black/5">
              <img
                src="/images/banner/ChatGPT_Image_Jul_5,_2026,_08_55_41_AM.png"
                alt="Architectural project management illustration"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-luxury-gold/30 rounded-xl pointer-events-none" />
          </motion.div>
        </div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {categories.map((cat, i) => (
            <div
              key={cat.label}
              className={`flex flex-col items-center text-center py-6 ${
                i < categories.length - 1 ? 'lg:border-r lg:border-luxury-black/10' : ''
              }`}
            >
              <div className="w-16 h-16 rounded-full bg-[#E8EEF5] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <cat.icon size={28} className="text-luxury-black/70" strokeWidth={1.5} />
              </div>
              <span className="font-heading text-sm font-semibold tracking-[0.15em] uppercase text-luxury-black">
                {cat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Project Photographs */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-[#EDEAE5] rounded-2xl p-8 md:p-12 mb-8 border border-luxury-black/5"
        >
          <PanelHeading title="Project Photographs" />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {projectPhotos.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.05 }}
                className="aspect-[4/3] rounded-lg overflow-hidden group cursor-none"
              >
                <img
                  src={src}
                  alt={`Project photograph ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Clients Served */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-[#EDEAE5] rounded-2xl p-8 md:p-12 border border-luxury-black/5"
        >
          <PanelHeading title="Clients Served" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {clients.map((client, i) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.08 }}
                className={`flex flex-col items-center justify-center text-center py-4 min-h-[80px] ${
                  i < clients.length - 1 ? 'lg:border-r lg:border-luxury-black/10' : ''
                }`}
              >
                <span className="font-heading text-lg md:text-xl font-bold text-luxury-black leading-tight">
                  {client.name}
                </span>
                {client.sub && (
                  <span className="font-body text-[10px] tracking-[0.15em] uppercase text-luxury-black/50 mt-1">
                    {client.sub}
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
