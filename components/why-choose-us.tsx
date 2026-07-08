'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle2, Clock, Users, Star, Award, Zap } from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: 'Quality Assurance',
    desc: 'We maintain the highest standards in every project through rigorous quality control processes.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    desc: 'We value your time and deliver as promised — always on schedule, always within budget.',
  },
  {
    icon: Users,
    title: 'Experienced Team',
    desc: 'Our experts bring knowledge, creativity and innovation to every challenge.',
  },
  {
    icon: Star,
    title: 'Client Satisfaction',
    desc: 'Your success is our greatest achievement. We measure our worth by your satisfaction.',
  },
  {
    icon: CheckCircle2,
    title: 'Proven Track Record',
    desc: '15+ years of excellence delivering landmark projects across India.',
  },
  {
    icon: Zap,
    title: 'Innovative Solutions',
    desc: 'Cutting-edge technology and modern methods for smarter, faster builds.',
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="why" ref={ref} className="py-32 bg-white relative overflow-hidden">
      {/* Background wireframe */}
      <div className="absolute inset-0 blueprint-bg-light opacity-60 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-luxury-red/5 to-transparent pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-6 h-px bg-luxury-red" />
              <span className="section-label">Why Choose Us</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-heading text-4xl md:text-5xl font-bold text-luxury-black leading-tight mb-6"
            >
              Driven By Expertise.
              <br />
              <span className="text-luxury-black/50">Committed To Excellence.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-luxury-black/50 font-body leading-relaxed mb-8"
            >
              With over 15 years of experience and 50+ landmark projects, we stand as India&apos;s most trusted construction partner — delivering excellence at every level.
            </motion.p>

            {/* Stats bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-3 gap-4 mt-8"
            >
              {[
                { num: '15+', label: 'Years' },
                { num: '50+', label: 'Projects' },
                { num: '98%', label: 'Satisfaction' },
              ].map((s, i) => (
                <div key={i} className="text-center p-4 rounded-xl border border-black/[0.08] bg-gray-50">
                  <div className="font-heading text-2xl font-bold text-luxury-red mb-1">{s.num}</div>
                  <div className="text-luxury-black/50 text-xs font-body">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Reasons Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {reasons.map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.1 }}
                className="group p-5 rounded-xl border border-black/[0.08] bg-gray-50 hover:border-luxury-red/30 hover:bg-white hover:shadow-lg transition-all duration-400"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg border border-luxury-red/30 flex items-center justify-center group-hover:bg-luxury-red/10 transition-colors duration-300">
                    <reason.icon size={16} className="text-luxury-red" />
                  </div>
                  <h3 className="font-body font-semibold text-luxury-black text-sm">{reason.title}</h3>
                </div>
                <p className="text-luxury-black/50 font-body text-xs leading-relaxed">{reason.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
