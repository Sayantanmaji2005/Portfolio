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
      className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-5 lg:px-6 pointer-events-none"
    >
      <div className="max-w-[1560px] mx-auto flex flex-col items-stretch lg:items-center pointer-events-auto">
        {/* ── Floating Full-Rounded Capsule Pill Navbar (Compact & Centered on Desktop) ── */}
        <nav
          aria-label="Primary navigation"
          className={`w-full lg:w-fit flex items-center justify-between gap-2 lg:gap-4 rounded-full px-4 sm:px-6 lg:px-5 xl:px-6 transition-all duration-300 md:backdrop-blur-md border-[1.5px] border-[#090B10]/85 transform-gpu ${
            scrolled
              ? 'py-2 shadow-[4px_4px_0px_#090B10]'
              : 'py-2 sm:py-2.5 shadow-[3px_3px_0px_#090B10]'
          }`}
          style={{
            backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.96)',
          }}
        >
          {/* Left: Spider-Man 2D Semi-Handwritten Signature Wordmark */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            onMouseEnter={playHover}
            className="cursor-pointer focus:outline-none shrink-0 group text-left py-0.5"
            aria-label="Scroll to top"
          >
            <span
              className="text-[22px] sm:text-[24px] xl:text-[26px] font-bold tracking-[-0.015em] text-[#090B10] group-hover:opacity-85 transition-opacity leading-none block pr-1"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              Sayantan{' '}
              <span className="text-[#DC2626] pr-1">
                Maji
              </span>
            </span>
          </button>

          {/* Center: Bold 2D Capsule Navigation Links (Desktop lg+) */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {primaryLinks.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollToSection(id)}
                  onMouseEnter={playHover}
                  className={`relative px-2.5 xl:px-3.5 py-1 rounded-full text-[14px] xl:text-[15px] tracking-normal transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-white font-bold'
                      : 'text-[#090B10] hover:text-[#DC2626] hover:bg-red-50/70 font-bold'
                  }`}
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="floatingNavActivePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#1D4ED8] border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] -z-10"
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
                className={`relative inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-1 rounded-full text-[14px] xl:text-[15px] tracking-normal transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                  isSecondaryActive || moreOpen
                    ? 'text-white font-bold bg-[#DC2626] border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10]'
                    : 'text-[#090B10] hover:text-[#DC2626] hover:bg-red-50/70 font-bold'
                }`}
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                <span>Explore</span>
                <FiChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isSecondaryActive || moreOpen ? 'text-white' : 'text-[#090B10]'
                  } ${moreOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 mt-3.5 w-[300px] rounded-2xl bg-white border-[1.5px] border-[#090B10] shadow-[5px_5px_0px_#090B10] overflow-hidden z-50 p-2 space-y-1"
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
                            active ? 'bg-blue-50 border border-[#1D4ED8]/30' : 'hover:bg-red-50/60'
                          }`}
                        >
                          <div className="p-2 rounded-xl border-[1.5px] border-[#090B10]/80 bg-blue-50 text-[#1D4ED8] shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p
                              className="text-[15px] font-bold text-[#090B10] leading-tight"
                              style={{ fontFamily: "'Kalam', cursive" }}
                            >
                              {item.label}
                            </p>
                            <p
                              className="text-[13px] text-slate-600 mt-0.5 leading-snug truncate"
                              style={{ fontFamily: "'Kalam', cursive" }}
                            >
                              {item.desc}
                            </p>
                          </div>
                          <FiArrowRight className="w-3.5 h-3.5 text-[#DC2626] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Clean Floating Pill Status Cluster */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Visitor Counter Capsule */}
            <div
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border-[1.5px] border-[#090B10]/80 text-[#090B10] text-[13px] font-bold shadow-[2px_2px_0px_#090B10]"
              style={{ fontFamily: "'Kalam', cursive" }}
              title="Total Unique Portfolio Visitors"
            >
              <FiEye className="w-3.5 h-3.5 text-[#1D4ED8]" />
              <span>{formattedCount}</span>
            </div>

            {/* Live Open to Work Capsule */}
            <div
              className="hidden xl:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border-[1.5px] border-[#090B10] text-[#DC2626] text-[13px] font-bold tracking-tight shadow-[2px_2px_0px_#090B10] whitespace-nowrap"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DC2626]" />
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
              className="lg:hidden w-9 h-9 rounded-full bg-white border-[1.5px] border-[#090B10] text-[#090B10] hover:bg-red-50 flex items-center justify-center shadow-[2px_2px_0px_#090B10] cursor-pointer active:scale-95 transition-all"
            >
              {mobileOpen ? <FiX className="w-4 h-4" /> : <FiMenu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Rounded Floating 2D Sheet */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden mt-2.5 rounded-3xl p-4 bg-white border-[1.5px] border-[#090B10] shadow-[6px_6px_0px_#090B10]"
            >
              <div className="flex items-center justify-between px-1 pb-3 mb-3 border-b border-slate-200">
                <span
                  className="inline-flex items-center gap-2 text-[13px] font-bold text-[#DC2626]"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  <span className="w-2 h-2 rounded-full bg-[#DC2626] animate-pulse" />
                  Open to Work
                </span>
                <span
                  className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#090B10]"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  <FiEye className="w-3.5 h-3.5 text-[#1D4ED8]" />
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
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-sm font-bold transition-colors cursor-pointer text-left border-[1.5px] ${
                        active
                          ? 'bg-[#DC2626] text-white border-[#090B10] shadow-[2px_2px_0px_#090B10]'
                          : 'bg-white text-[#090B10] hover:bg-blue-50 border-[#090B10]/20'
                      }`}
                      style={{ fontFamily: "'Kalam', cursive" }}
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
