'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, ArrowUpRight } from 'lucide-react';

const categories = ['All', 'Commercial', 'Residential', 'Industrial', 'Infrastructure'];

const projects = [
  {
    title: 'Commercial Complex',
    location: 'Gurugram, Haryana',
    category: 'Commercial',
    image: '/images/sketch/WhatsApp_Image_2026-07-03_at_12.14.39_PM.jpeg',
    size: 'large',
  },
  {
    title: 'Luxury Residences',
    location: 'Mumbai, Maharashtra',
    category: 'Residential',
    image: '/images/sketch/WhatsApp_Image_2026-07-03_at_12.14.40_PM_(3).jpeg',
    size: 'small',
  },
  {
    title: 'Industrial Facility',
    location: 'Pune, Maharashtra',
    category: 'Industrial',
    image: '/images/sketch/ChatGPT_Image_Jul_5,_2026,_09_21_19_AM.png',
    size: 'small',
  },
  {
    title: 'Corporate Office Park',
    location: 'Bengaluru, Karnataka',
    category: 'Commercial',
    image: '/images/sketch/ChatGPT_Image_Jul_5,_2026,_09_14_21_AM.png',
    size: 'medium',
  },
  {
    title: 'Infrastructure Project',
    location: 'Delhi NCR',
    category: 'Infrastructure',
    image: '/images/sketch/ChatGPT_Image_Jul_5,_2026,_09_21_19_AM.png',
    size: 'medium',
  },
  {
    title: 'Premium Apartments',
    location: 'Hyderabad, Telangana',
    category: 'Residential',
    image: '/images/sketch/WhatsApp_Image_2026-07-03_at_12.14.40_PM_(3).jpeg',
    size: 'small',
  },
];

export default function Projects() {
  const [active, setActive] = useState('All');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" ref={ref} className="py-32 bg-white relative">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-6 h-px bg-luxury-red" />
              <span className="section-label">Featured Projects</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-heading text-4xl md:text-5xl font-bold text-luxury-black leading-tight"
            >
              Building Landmarks That Last
            </motion.h2>
          </div>

          {/* Filter Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase font-body transition-all duration-300 magnetic-btn ${
                  active === cat
                    ? 'bg-luxury-red text-white'
                    : 'border border-black/15 text-luxury-black/50 hover:text-luxury-black hover:border-black/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.08 }}
              className={`project-card group relative rounded-2xl overflow-hidden cursor-none ${
                project.size === 'large' ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
              style={{ height: project.size === 'large' ? '420px' : '280px' }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="project-image w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-luxury-black/30 to-transparent" />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-luxury-red/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-luxury-red text-xs font-semibold tracking-widest uppercase font-body mb-2">
                      {project.category}
                    </div>
                    <h3 className="font-heading text-xl font-bold text-white mb-1">{project.title}</h3>
                    <div className="flex items-center gap-1.5 text-white/50 text-sm font-body">
                      <MapPin size={12} className="text-luxury-red" />
                      {project.location}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-luxury-red flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 shrink-0">
                    <ArrowUpRight size={16} className="text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
