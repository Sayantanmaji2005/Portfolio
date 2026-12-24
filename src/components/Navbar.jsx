import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiHome,
  FiUser,
  FiCpu,
  FiBriefcase,
  FiAward,
  FiFolder,
  FiImage,
  FiTerminal,
  FiGithub,
  FiMail,
  FiEye,
  FiMenu,
  FiX,
  FiChevronDown,
  FiArrowRight,
} from 'react-icons/fi';
import useSoundEffects from '../hooks/useSoundEffects';
import useVisitorCount from '../hooks/useVisitorCount';

const primaryLinks = [
  { id: 'about', label: 'About', icon: FiUser },
  { id: 'skills', label: 'Skills', icon: FiCpu },
  { id: 'experience', label: 'Experience', icon: FiBriefcase },
  { id: 'education', label: 'Education', icon: FiAward },
  { id: 'projects', label: 'Projects', icon: FiFolder },
  { id: 'contact', label: 'Contact', icon: FiMail },
];

const secondaryLinks = [
  {
    id: 'gallery',
    label: 'Visual Gallery',
    desc: 'Interactive editorial photo archive',
    icon: FiImage,
    accent: 'text-sky-600 bg-sky-50 border-sky-200/80',
  },
  {
    id: 'terminal',
    label: 'Interactive Shell',
    desc: 'Query developer specs & telemetry',
    icon: FiTerminal,
    accent: 'text-indigo-600 bg-indigo-50 border-indigo-200/80',
  },
  {
    id: 'github',
    label: 'GitHub Activity',
    desc: 'Open-source repositories & stats',
    icon: FiGithub,
    accent: 'text-emerald-600 bg-emerald-50 border-emerald-200/80',
  },
];

const allSections = [
  { id: 'home', label: 'Home', icon: FiHome },
  ...primaryLinks,
  ...secondaryLinks.map(({ id, label, icon }) => ({ id, label, icon })),
];

const Navbar = () => {
  const { playHover, playClick } = useSoundEffects();
  const { formattedCount } = useVisitorCount();
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);

  // Enforce clean light mode exclusively
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark');
    root.style.colorScheme = 'light';
    try {
      localStorage.setItem('theme', 'light');
    } catch {
      // ignore storage errors
    }
  }, []);

  // Passive scroll elevation tracking
  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 18;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active viewport section across all anchors
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-48% 0px -46% 0px', threshold: 0 }
    );

    const observed = [];
    allSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observed.push(el);
      }
    });

    return () => {
      observed.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);

  // Close menus on outside click or Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const scrollToSection = (id) => {
    playClick();
    setMoreOpen(false);
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const isSecondaryActive = secondaryLinks.some((item) => item.id === activeSection);

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none"
    >
      <div className="max-w-6xl mx-auto pointer-events-auto">
        {/* ── Floating Full-Rounded Capsule Pill Navbar ── */}
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between gap-3 rounded-full px-5 sm:px-7 transition-all duration-300 backdrop-blur-2xl border ${
            scrolled
              ? 'py-2.5 border-slate-200/95 shadow-[0_18px_46px_rgba(15,23,42,0.14)]'
              : 'py-2.5 sm:py-3 border-white/80 shadow-[0_12px_36px_rgba(15,23,42,0.11)]'
          }`}
          style={{
            backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.96)' : 'rgba(248, 250, 252, 0.92)',
          }}
        >
          {/* Left: Bold Calligraphic Signature Wordmark Only */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            onMouseEnter={playHover}
            className="cursor-pointer focus:outline-none shrink-0 group text-left py-0.5"
            aria-label="Scroll to top"
          >
            <span
              className="text-[22px] sm:text-[25px] font-bold italic tracking-[-0.025em] text-[#090D16] group-hover:opacity-85 transition-opacity leading-none block pr-1.5"
              style={{ fontFamily: 'Newsreader, Georgia, serif' }}
            >
              Sayantan{' '}
              <span className="bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent pr-1">
                Maji
              </span>
            </span>
          </button>

          {/* Center: Bold Capsule Navigation Links (Desktop lg+) */}
          <div className="hidden lg:flex items-center gap-1">
            {primaryLinks.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollToSection(id)}
                  onMouseEnter={playHover}
                  className={`relative px-3.5 py-1.5 rounded-full text-[13.5px] tracking-[-0.01em] transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-blue-700 font-bold'
                      : 'text-[#0F172A] hover:text-blue-700 hover:bg-slate-200/60 font-semibold'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="floatingNavActivePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white border border-slate-200/90 shadow-xs -z-10"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}

            {/* Explore Dropdown Pill */}
            <div ref={moreRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setMoreOpen((v) => !v);
                }}
                onMouseEnter={playHover}
                aria-expanded={moreOpen}
                className={`relative inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[13.5px] tracking-[-0.01em] transition-colors duration-200 cursor-pointer ${
                  isSecondaryActive || moreOpen
                    ? 'text-blue-700 font-bold bg-white border border-slate-200/90 shadow-xs'
                    : 'text-[#0F172A] hover:text-blue-700 hover:bg-slate-200/60 font-semibold'
                }`}
              >
                <span>Explore</span>
                <FiChevronDown
                  className={`w-3.5 h-3.5 text-slate-700 transition-transform duration-200 ${
                    moreOpen ? 'rotate-180 text-blue-700' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 mt-3.5 w-[290px] rounded-2xl bg-white backdrop-blur-2xl border border-slate-200 shadow-[0_24px_60px_rgba(15,23,42,0.16)] overflow-hidden z-50 p-2 space-y-0.5"
                  >
                    {secondaryLinks.map((item) => {
                      const Icon = item.icon;
                      const active = activeSection === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => scrollToSection(item.id)}
                          onMouseEnter={playHover}
                          className={`group w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                            active ? 'bg-blue-50/80' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className={`p-2 rounded-xl border ${item.accent} shrink-0`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[13px] font-bold text-slate-900 leading-tight">
                              {item.label}
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5 leading-snug truncate">
                              {item.desc}
                            </p>
                          </div>
                          <FiArrowRight className="w-3.5 h-3.5 text-slate-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Clean Floating Pill Status Cluster (No Resume button) */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Visitor Counter Capsule */}
            <div
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 text-[#0F172A] font-mono text-[11.5px] font-bold shadow-xs"
              title="Total Unique Portfolio Visitors"
            >
              <FiEye className="w-3.5 h-3.5 text-blue-700" />
              <span>{formattedCount}</span>
            </div>

            {/* Live Open to Work Capsule */}
            <div className="hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-200 text-emerald-800 text-[11.5px] font-bold tracking-tight shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              <span>Open to Work</span>
            </div>

            {/* Mobile / Tablet Hamburger */}
            <button
              type="button"
              onClick={() => {
                playClick();
                setMobileOpen((v) => !v);
              }}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden w-9 h-9 rounded-full bg-white border border-slate-200/90 text-slate-900 hover:bg-slate-100 flex items-center justify-center shadow-xs cursor-pointer active:scale-95 transition-all"
            >
              {mobileOpen ? <FiX className="w-4 h-4" /> : <FiMenu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Rounded Floating Glass Sheet */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden mt-2.5 rounded-3xl p-4 bg-white backdrop-blur-2xl border border-slate-200 shadow-[0_24px_60px_rgba(15,23,42,0.16)]"
            >
              <div className="flex items-center justify-between px-1 pb-3 mb-3 border-b border-slate-200/80">
                <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-emerald-700">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Open to Work
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-slate-600">
                  <FiEye className="w-3.5 h-3.5 text-blue-700" />
                  {formattedCount} visits
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {allSections.map(({ id, label, icon }) => {
                  const Icon = icon;
                  const active = activeSection === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => scrollToSection(id)}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-xs font-bold transition-colors cursor-pointer text-left ${
                        active
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-slate-50 text-slate-800 hover:bg-slate-100 border border-slate-200/70'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;
