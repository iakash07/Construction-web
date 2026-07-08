'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MessageSquare, Ruler, HardHat, PackageCheck, Headphones } from 'lucide-react';

const steps = [
  {
    num: '01',
    icon: MessageSquare,
    title: 'Consult & Plan',
    desc: 'Understanding your vision and defining detailed requirements and timelines.',
  },
  {
    num: '02',
    icon: Ruler,
    title: 'Design & Engineer',
    desc: 'Creating innovative designs and detailed engineering plans.',
  },
  {
    num: '03',
    icon: HardHat,
    title: 'Build & Execute',
    desc: 'Executing with precision, quality and safety standards.',
  },
  {
    num: '04',
    icon: PackageCheck,
    title: 'Deliver & Handover',
    desc: 'Delivering on time with exceptional quality and attention to detail.',
  },
  {
    num: '05',
    icon: Headphones,
    title: 'Support & Maintain',
    desc: 'Providing ongoing support for long-term success and satisfaction.',
  },
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="process" ref={ref} className="py-32 bg-luxury-black relative overflow-hidden">
      <div className="absolute inset-0 blueprint-bg opacity-20 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-6 h-px bg-luxury-red" />
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label"
          >
            Our Process
          </motion.span>
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight mb-20"
        >
          Delivering Excellence At Every Step
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-luxury-red/40 to-transparent origin-left hidden lg:block"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.3 + i * 0.15 }}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Icon circle */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center bg-luxury-dark group-hover:border-luxury-red/40 transition-colors duration-500 group-hover:bg-luxury-red/5">
                    <step.icon size={24} className="text-luxury-red" />
                  </div>
                  <motion.div
                    animate={isInView ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 2, delay: 1 + i * 0.2, repeat: Infinity, repeatDelay: 3 }}
                    className="absolute -inset-1 rounded-full border border-luxury-red/20"
                  />
                  {/* Step number */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-luxury-red rounded-full flex items-center justify-center">
                    <span className="text-white text-[9px] font-bold">{step.num}</span>
                  </div>
                </div>

                <h3 className="font-body font-semibold text-white text-sm mb-2 tracking-wide">{step.title}</h3>
                <p className="text-white/40 font-body text-xs leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
