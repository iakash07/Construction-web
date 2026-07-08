'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Linkedin, Mail, Phone, Quote } from 'lucide-react';

const team = [
  {
    name: 'Rajesh Kumar',
    role: 'Chief Executive Officer',
    bio: 'A visionary leader with 20+ years in construction and real estate development across South Asia.',
    experience: '20+ Years',
    quote: '"Excellence is not a destination but a continuous journey."',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=600',
    linkedin: '#',
    email: 'rajesh@crescentia.in',
    phone: '+91 98765 43210',
  },
  {
    name: 'Priya Sharma',
    role: 'Chief Design Officer',
    bio: 'Award-winning architect who transforms conceptual visions into breathtaking architectural reality.',
    experience: '15+ Years',
    quote: '"Design is where science and art break even."',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=600',
    linkedin: '#',
    email: 'priya@crescentia.in',
    phone: '+91 98765 43211',
  },
  {
    name: 'Arjun Mehta',
    role: 'Head of Construction',
    bio: 'A seasoned construction professional known for delivering complex mega-projects on time and budget.',
    experience: '18+ Years',
    quote: '"Build not just structures, but legacies."',
    image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=600',
    linkedin: '#',
    email: 'arjun@crescentia.in',
    phone: '+91 98765 43212',
  },
  {
    name: 'Neha Patel',
    role: 'Director of Operations',
    bio: 'Operational excellence champion who ensures every project runs seamlessly from inception to delivery.',
    experience: '12+ Years',
    quote: '"Precision in process is the foundation of perfection."',
    image: 'https://images.pexels.com/photos/3765114/pexels-photo-3765114.jpeg?auto=compress&cs=tinysrgb&w=600',
    linkedin: '#',
    email: 'neha@crescentia.in',
    phone: '+91 98765 43213',
  },
];

function TeamCard({ member, index, isInView }: { member: typeof team[0]; index: number; isInView: boolean }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    const y = -(e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    setTilt({ x: x * 4, y: y * 4 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsFlipped(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
      className="flip-card h-[480px] cursor-none"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="flip-card-inner w-full h-full"
        style={{
          rotateY: isFlipped ? 180 : 0,
          rotateX: !isFlipped ? tilt.x : 0,
        }}
        animate={{
          rotateY: isFlipped ? 180 : 0,
          rotateX: !isFlipped ? tilt.x : 0,
          rotateZ: !isFlipped ? tilt.y * 0.3 : 0,
        }}
        transition={{ duration: 0.8, ease: [0.175, 0.885, 0.32, 1.275] }}
      >
        {/* Front */}
        <div className="flip-card-front bg-luxury-dark border border-white/[0.06] flex flex-col overflow-hidden">
          <div className="relative flex-1">
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark via-luxury-dark/20 to-transparent" />

            {/* Red accent line */}
            <motion.div
              animate={isFlipped ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-luxury-red origin-left"
            />
          </div>
          <div className="p-5 bg-luxury-dark">
            <h3 className="font-heading text-xl font-bold text-white mb-1">{member.name}</h3>
            <div className="flex items-center gap-2">
              <div className="w-4 h-px bg-luxury-red" />
              <p className="text-luxury-red text-xs font-body tracking-widest uppercase">{member.role}</p>
            </div>
          </div>
        </div>

        {/* Back */}
        <div className="flip-card-back bg-luxury-charcoal border border-luxury-red/20 flex flex-col p-6 justify-between overflow-hidden">
          {/* Animated border */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-10 opacity-20"
              style={{
                background: 'conic-gradient(from 0deg, transparent, #D62828, transparent)',
              }}
            />
            <div className="absolute inset-[1px] bg-luxury-charcoal rounded-2xl" />
          </div>

          <div className="relative z-10">
            {/* Quote */}
            <div className="flex gap-3 mb-4">
              <Quote size={20} className="text-luxury-red shrink-0 mt-0.5" />
              <p className="text-white/70 font-body text-sm italic leading-relaxed">{member.quote}</p>
            </div>

            {/* Image + Info */}
            <div className="flex gap-4 items-center mb-5">
              <img
                src={member.image}
                alt={member.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-luxury-red/40"
              />
              <div>
                <h3 className="font-heading font-bold text-white text-base">{member.name}</h3>
                <p className="text-luxury-red text-xs font-body tracking-wide uppercase mt-0.5">{member.role}</p>
                <p className="text-white/40 text-xs font-body mt-0.5">{member.experience} Experience</p>
              </div>
            </div>

            <p className="text-white/50 font-body text-sm leading-relaxed mb-5">{member.bio}</p>
          </div>

          {/* Contact */}
          <div className="relative z-10 space-y-2 border-t border-white/[0.06] pt-4">
            <div className="flex items-center gap-3 text-white/40 hover:text-white transition-colors group">
              <Mail size={13} className="text-luxury-red" />
              <span className="text-xs font-body">{member.email}</span>
            </div>
            <div className="flex items-center gap-3 text-white/40 hover:text-white transition-colors">
              <Phone size={13} className="text-luxury-red" />
              <span className="text-xs font-body">{member.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-white/40 hover:text-white transition-colors">
              <Linkedin size={13} className="text-luxury-red" />
              <span className="text-xs font-body">LinkedIn Profile</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Team() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="team" ref={ref} className="py-32 bg-luxury-black relative overflow-hidden">
      <div className="absolute inset-0 blueprint-bg opacity-20 pointer-events-none" />

      {/* Large BG text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-heading font-bold text-[200px] text-white/[0.02] whitespace-nowrap select-none pointer-events-none">
        TEAM
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-6 h-px bg-luxury-red" />
            <span className="section-label">Our Leadership</span>
            <div className="w-6 h-px bg-luxury-red" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold text-white"
          >
            The Minds Behind The Masterpieces
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/40 font-body mt-4 max-w-lg mx-auto text-sm"
          >
            Hover over a card to discover the brilliant individuals driving Crescentia&apos;s vision forward.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <TeamCard key={i} member={member} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
