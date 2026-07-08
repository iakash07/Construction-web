'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Amara Dsei',
    role: 'Homeowner',
    review: 'Every material choice and layout decision felt intentional. Crescentia turned a stressful renovation into a genuinely enjoyable, collaborative experience from start to finish.',
    rating: 5,
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 2,
    name: 'Vikram Nair',
    role: 'Managing Director, TechSpace Corp',
    review: 'Crescentia delivered our corporate campus 3 weeks ahead of schedule without compromising on quality. Their attention to detail and professionalism is truly unmatched in the industry.',
    rating: 5,
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 3,
    name: 'Sunita Reddy',
    role: 'Real Estate Developer',
    review: 'Partnering with Crescentia has been transformational. Their innovative approach and exceptional execution have made our luxury residential project a landmark in Mumbai.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame: number;
    let start: number | null = null;
    const duration = 6000;

    const tick = (timestamp: number) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);
      if (elapsed < duration) {
        frame = requestAnimationFrame(tick);
      } else {
        setCurrent((c) => (c + 1) % testimonials.length);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [current]);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section id="testimonials" ref={ref} className="py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 blueprint-bg-light opacity-60 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-6 h-px bg-luxury-red" />
              <span className="section-label">Testimonials</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="font-heading text-4xl md:text-5xl font-bold text-luxury-black"
            >
              Designed With Trust
              <br />
              <span className="text-luxury-black/50">&amp; Satisfaction</span>
            </motion.h2>
          </div>

          {/* Nav Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="flex gap-3"
          >
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-black/15 flex items-center justify-center hover:border-luxury-red hover:bg-luxury-red/10 transition-all duration-300 magnetic-btn"
            >
              <ChevronLeft size={18} className="text-luxury-black" />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-black/15 flex items-center justify-center hover:border-luxury-red hover:bg-luxury-red/10 transition-all duration-300 magnetic-btn"
            >
              <ChevronRight size={18} className="text-luxury-black" />
            </button>
          </motion.div>
        </div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="grid lg:grid-cols-2 gap-8 items-center"
            >
              {/* Image */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-[3/4] max-h-[500px]">
                <motion.img
                  key={t.image}
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.8 }}
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/40 to-transparent" />
              </div>

              {/* Review Card */}
              <div className="bg-gray-50 border border-black/[0.08] rounded-2xl p-8 lg:p-10 relative overflow-hidden shadow-sm">
                {/* Large quote */}
                <Quote size={64} className="absolute top-6 right-6 text-luxury-red/10" />

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <Star size={16} className="text-luxury-red fill-luxury-red" />
                    </motion.div>
                  ))}
                </div>

                {/* Review text */}
                <div className="flex gap-4 mb-8">
                  <div className="text-luxury-red font-heading text-5xl leading-none font-bold opacity-60">&ldquo;</div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="font-heading text-xl md:text-2xl font-medium text-luxury-black/90 leading-relaxed italic"
                  >
                    {t.review}
                  </motion.p>
                </div>

                {/* Client */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-body font-semibold text-luxury-black text-sm">— {t.name}</div>
                    <div className="text-luxury-black/50 font-body text-xs mt-0.5">{t.role}</div>
                  </div>

                  {/* Slide Number */}
                  <div className="font-heading text-3xl font-bold text-luxury-black/10">
                    {String(current + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-6 h-0.5 bg-black/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-luxury-red rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
