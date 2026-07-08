'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Settings, Building2, Layers, PenTool, BarChart3, ArrowUpRight } from 'lucide-react';

const services = [
  {
    icon: Settings,
    title: 'Project Management',
    desc: 'End-to-end planning, coordination and monitoring for successful project delivery.',
    image: '/images/banner/ChatGPT_Image_Jul_5,_2026,_08_55_41_AM.png',
  },
  {
    icon: Building2,
    title: 'Construction',
    desc: 'Delivering high-quality construction solutions with safety and precision.',
    image: '/images/sketch/ChatGPT_Image_Jul_5,_2026,_09_21_19_AM.png',
  },
  {
    icon: Layers,
    title: 'Interior Fit-Outs',
    desc: 'Creating functional and inspiring interiors tailored to your needs.',
    image: '/images/sketch/ChatGPT_Image_Jul_5,_2026,_09_14_21_AM.png',
  },
  {
    icon: PenTool,
    title: 'Design & Build',
    desc: 'Integrated design and construction solutions for efficient and innovative results.',
    image: '/images/sketch/WhatsApp_Image_2026-07-03_at_12.14.40_PM_(3).jpeg',
  },
  {
    icon: BarChart3,
    title: 'Consulting',
    desc: 'Expert consultation to help you make informed decisions for your projects.',
    image: '/images/sketch/WhatsApp_Image_2026-07-03_at_12.14.39_PM.jpeg',
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" ref={ref} className="py-32 bg-luxury-black relative overflow-hidden">
      <div className="absolute inset-0 blueprint-bg opacity-20 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-6 h-px bg-luxury-red" />
              <span className="section-label">What We Do</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight"
            >
              Our Services
            </motion.h2>
          </div>
          <motion.button
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex btn-luxury btn-luxury-outline magnetic-btn group text-sm"
          >
            View All Services
            <ArrowUpRight size={14} className="group-hover:text-luxury-red transition-colors" />
          </motion.button>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {services.map((svc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.1 }}
              className="service-card group bg-luxury-dark rounded-2xl overflow-hidden border border-white/[0.05] hover:border-luxury-red/20"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark via-luxury-dark/20 to-transparent" />
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 bg-luxury-red rounded-full flex items-center justify-center">
                    <ArrowUpRight size={14} className="text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg border border-luxury-red/30 flex items-center justify-center group-hover:bg-luxury-red/10 transition-colors duration-300">
                    <svc.icon size={14} className="text-luxury-red" />
                  </div>
                </div>
                <h3 className="font-body font-semibold text-white text-base mb-2 group-hover:text-luxury-red transition-colors duration-300">
                  {svc.title}
                </h3>
                <p className="text-white/40 font-body text-sm leading-relaxed">{svc.desc}</p>

                <div className="mt-4 flex items-center gap-2 text-luxury-red opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-8px] group-hover:translate-x-0">
                  <span className="text-xs font-semibold tracking-wider uppercase">Learn More</span>
                  <ArrowUpRight size={12} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
