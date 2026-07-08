'use client';

import { motion } from 'framer-motion';

const brands = [
  'Larsen & Toubro',
  'TATA',
  'UltraTech',
  'Dalmia',
  'JSW',
  'ACC',
  'Godrej',
  'Birla',
  'Mahindra',
  'Adani',
];

export default function BrandsMarquee() {
  const doubled = [...brands, ...brands];

  return (
    <section className="mt-8 py-8 border-y border-white/10 bg-luxury-black overflow-hidden relative">
      <div className="flex items-center gap-0 overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="flex items-center gap-16 whitespace-nowrap"
        >
          {doubled.map((brand, i) => (
            <div
              key={i}
              className="flex items-center gap-16 shrink-0"
            >
              <div className="flex items-center gap-3 group cursor-none">
                <div className="w-2 h-2 rounded-full bg-luxury-red/50 group-hover:bg-luxury-red transition-colors duration-300" />
                <span className="text-white/70 group-hover:text-white font-body font-semibold text-sm tracking-widest uppercase transition-colors duration-300">
                  {brand}
                </span>
              </div>
              <div className="w-px h-4 bg-white/20" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
