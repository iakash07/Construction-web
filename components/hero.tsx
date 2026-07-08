'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';

const stats = [
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 50, suffix: '+', label: 'Projects Completed' },
  { value: 100, suffix: '+', label: 'Happy Clients' },
  { value: 100, suffix: '+', label: 'Expert Professionals' },
];

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = to / 40;
          const timer = setInterval(() => {
            start += step;
            if (start >= to) { setCount(to); clearInterval(timer); }
            else setCount(Math.floor(start));
          }, 40);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [to]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const LINES = ['ELEVATING', 'VISION,', 'DELIVERING', 'EXCELLENCE'];
const CHAR_DELAY = 60;   // ms per character typed
const LINE_PAUSE = 320;  // ms pause between lines
const CYCLE_MS = 10000;  // total cycle length in ms
const RESET_PAUSE = 500; // ms blank gap before retyping

function TypewriterHeading() {
  const [typedLines, setTypedLines] = useState<string[]>(['', '', '', '']);
  const [activeLine, setActiveLine] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cycleStartRef = useRef<number>(0);

  const clearTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  const runCycle = () => {
    cycleStartRef.current = Date.now();
    setTypedLines(['', '', '', '']);
    setActiveLine(0);
    setIsTyping(true);

    let currentLine = 0;
    let currentChar = 0;

    const type = () => {
      if (currentLine >= LINES.length) {
        // All lines typed — wait until 10s cycle completes then restart
        setIsTyping(false);
        const elapsed = Date.now() - cycleStartRef.current;
        const remaining = Math.max(CYCLE_MS - elapsed, 100);
        timerRef.current = setTimeout(() => {
          // Wipe text instantly, short blank pause, then retype
          setTypedLines(['', '', '', '']);
          setActiveLine(0);
          timerRef.current = setTimeout(runCycle, RESET_PAUSE);
        }, remaining);
        return;
      }

      const lineText = LINES[currentLine];

      if (currentChar < lineText.length) {
        const charToAdd = currentChar;
        const lineToAdd = currentLine;
        setTypedLines((prev) => {
          const next = [...prev];
          next[lineToAdd] = lineText.slice(0, charToAdd + 1);
          return next;
        });
        currentChar++;
        timerRef.current = setTimeout(type, CHAR_DELAY);
      } else {
        currentLine++;
        currentChar = 0;
        setActiveLine(currentLine);
        timerRef.current = setTimeout(type, LINE_PAUSE);
      }
    };

    timerRef.current = setTimeout(type, 0);
  };

  useEffect(() => {
    // Initial delay before first cycle
    timerRef.current = setTimeout(runCycle, 500);
    return clearTimer;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mb-6">
      {LINES.map((line, i) => {
        const isRed = i === 3;
        const isActiveCursor = i === activeLine && isTyping;
        const text = typedLines[i];

        return (
          <div key={i} className="overflow-hidden">
            <span
              className={`font-heading text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] block tracking-tight ${
                isRed ? 'text-luxury-red' : 'text-luxury-black'
              }`}
            >
              {text}
              {isActiveCursor && (
                <span className="inline-block w-[3px] h-[0.82em] ml-1 align-middle bg-luxury-red animate-pulse rounded-sm" />
              )}
              {/* Reserve line height even when empty */}
              {text.length === 0 && (
                <span className="invisible select-none">{line[0]}</span>
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background — looping banner video */}
      <motion.div
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: 'linear' }}
        className="absolute inset-0"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center"
          aria-label="Crescentia construction banner"
        >
          <source src="/images/banner/Full Video Without An (1) (1).mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 pt-28 w-full">
        <div className="max-w-3xl">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-px bg-luxury-red" />
            <span className="section-label">Building Tomorrow, Today</span>
          </motion.div>

          {/* Typewriter Heading */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <TypewriterHeading />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="text-luxury-black/70 text-base md:text-lg font-body leading-relaxed max-w-lg mb-10"
          >
            We are a leading construction and project management company committed to delivering exceptional results through innovation, integrity, and excellence.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.0 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-luxury btn-luxury-red magnetic-btn group"
            >
              Explore Projects
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowUpRight size={16} />
              </motion.span>
            </button>
            <button
              onClick={() => document.querySelector('#footer')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-luxury btn-luxury-outline-dark magnetic-btn group"
            >
              Talk To Us
              <ArrowUpRight size={16} className="group-hover:text-luxury-red transition-colors" />
            </button>
          </motion.div>
        </div>

        {/* Stats Card */}
        <motion.div
          initial={{ opacity: 0, y: 60, x: 60 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="absolute right-6 lg:right-12 bottom-28 hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-light rounded-2xl p-6 min-w-[240px]"
          >
            <div className="grid grid-cols-2 gap-5">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="font-heading text-3xl font-bold text-luxury-black mb-1">
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-luxury-black/60 text-xs font-body">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-luxury-black/50 hover:text-luxury-black transition-colors magnetic-btn"
      >
        <span className="text-xs tracking-widest uppercase font-body">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
