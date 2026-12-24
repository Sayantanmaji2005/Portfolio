import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * High-performance, GPU-accelerated Scroll Reveal Wrapper (120 FPS).
 */
export const ScrollReveal = ({ 
  children, 
  delay = 0, 
  direction = 'up',
  distance = 28,
  duration = 0.55,
  className = ''
}) => {
  const directions = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    scale: { scale: 0.96, y: 16 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...(directions[direction] || directions.up) }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ willChange: 'transform, opacity' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Live Scroll-Linked Parallax Container (GPU transform only).
 */
export const ScrollParallax = ({
  children,
  offset = 30,
  className = '',
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.25,
  });

  const y = useTransform(smoothProgress, [0, 0.5, 1], [offset, 0, -offset * 0.5]);

  return (
    <motion.div ref={ref} style={{ y, willChange: 'transform' }} className={className}>
      {children}
    </motion.div>
  );
};

/**
 * Top Scroll Progress Bar
 */
export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-500 z-50 origin-left pointer-events-none"
      style={{ scaleX }}
    />
  );
};

const waypointSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Profile' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Clean Editorial Scroll Waypoint Indicator (Desktop 2xl+).
 */
export const ScrollTelemetryHUD = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const unsub = smoothProgress.on('change', (v) => {
      setScrollPct(Math.min(100, Math.max(0, Math.round(v * 100))));
    });
    return () => unsub();
  }, [smoothProgress]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    waypointSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Page section navigation"
      className="hidden 2xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3 px-2 py-3.5 rounded-full bg-white/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-white/10 backdrop-blur-xl shadow-sm"
    >
      <span className="text-[10px] font-mono font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
        {String(scrollPct).padStart(2, '0')}%
      </span>

      <div className="relative flex flex-col items-center gap-2 py-1">
        <div className="absolute top-1 bottom-1 w-[1.5px] bg-slate-200 dark:bg-slate-800 rounded-full" />
        <motion.div
          className="absolute top-1 w-[1.5px] bg-blue-600 dark:bg-sky-400 rounded-full origin-top"
          style={{
            height: 'calc(100% - 8px)',
            scaleY: smoothProgress,
          }}
        />

        {waypointSections.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollTo(sec.id)}
              title={sec.label}
              className="group relative z-10 flex items-center justify-center w-4 h-4 cursor-pointer"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-2.5 h-2.5 bg-blue-600 dark:bg-sky-400 ring-4 ring-blue-500/15 dark:ring-sky-400/20'
                    : 'w-1.5 h-1.5 bg-slate-300 dark:bg-slate-600 group-hover:bg-blue-500 dark:group-hover:bg-sky-400 group-hover:scale-125'
                }`}
              />
              <span className="absolute right-6 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[10px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-slate-700/80 shadow-md">
                {sec.label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};

export default ScrollReveal;
