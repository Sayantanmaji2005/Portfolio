import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { playHoverSound, playClickSound } from '../utils/soundFx';
import MagneticButton from './MagneticButton';
import { FiArrowRight, FiDownload, FiMail, FiVolume2, FiVolumeX } from 'react-icons/fi';

const Hero = () => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  /* ── Auto Pause Video when Scrolled Out of View & Auto Play when Scrolled In ── */
  useEffect(() => {
    const section = document.getElementById('home');
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (videoRef.current) {
            if (entry.isIntersecting) {
              videoRef.current.play().catch(() => {});
            } else {
              videoRef.current.pause();
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden z-10 overflow-x-hidden text-white"
    >
      {/* ── SPLIT BACKGROUND: Left Side Video, Right Side Constant Sleek Black Theme ── */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden flex flex-col lg:flex-row bg-[#08090D]">
        {/* Left Side: Native GPU-Decoded Video Background (No CSS Filters / No Scroll Resampling) */}
        <div className="w-full lg:w-1/2 h-full relative overflow-hidden">
          <video
            ref={videoRef}
            src="/video.mp4"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          />
          {/* Subtle gradient overlay to soften video edge into right panel */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#08090D] z-[1] hidden lg:block" />
          <div className="absolute inset-0 bg-[#08090D]/50 z-[1] lg:hidden" />
        </div>

        {/* Right Side: Constant Black Theme Background with Static 2D Vector Accent */}
        <div className="w-full lg:w-1/2 h-full bg-[#08090D] relative hidden lg:block border-l border-zinc-800/60 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-950/20 via-[#08090D] to-[#08090D]" />
          <svg
            className="absolute inset-0 w-full h-full opacity-35"
            viewBox="0 0 600 800"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M -40 180 C 160 120, 320 280, 620 210"
              stroke="url(#heroGrad1)"
              strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.7 }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M -20 520 C 180 420, 380 610, 640 460"
              stroke="url(#heroGrad2)"
              strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.55 }}
              transition={{ duration: 2.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            />
            <circle
              cx="440"
              cy="220"
              r="140"
              stroke="rgba(56, 189, 248, 0.14)"
              strokeWidth="1"
              strokeDasharray="6 8"
            />
            <defs>
              <linearGradient id="heroGrad1" x1="0" y1="180" x2="620" y2="210" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2563EB" stopOpacity="0" />
                <stop offset="0.5" stopColor="#38BDF8" stopOpacity="0.65" />
                <stop offset="1" stopColor="#8B5CF6" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="heroGrad2" x1="0" y1="520" x2="640" y2="460" gradientUnits="userSpaceOnUse">
                <stop stopColor="#06B6D4" stopOpacity="0" />
                <stop offset="0.5" stopColor="#6366F1" stopOpacity="0.55" />
                <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Zero-Lag Static Radial Glow (Replaces expensive animated blur(40px) borderRadius blob) */}
      <div
        className="absolute top-1/2 right-[5%] -translate-y-1/2 w-[560px] h-[560px] pointer-events-none -z-10"
        style={{
          background: 'radial-gradient(circle, rgba(37,99,235,0.14) 0%, rgba(139,92,246,0.08) 45%, transparent 70%)',
        }}
      />

      {/* Sound Mute/Unmute Control in Bottom LEFT Corner */}
      <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-30">
        <button
          onClick={toggleMute}
          title={isMuted ? "Unmute Audio" : "Mute Audio"}
          className="p-2 sm:p-3 rounded-full bg-slate-900/95 hover:bg-slate-800 border border-slate-700 text-white shadow-xl transition-transform hover:scale-105 cursor-pointer flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-mono"
        >
          {isMuted ? <FiVolumeX className="w-3.5 h-3.5 text-slate-400" /> : <FiVolume2 className="w-3.5 h-3.5 text-emerald-400" />}
          <span className="hidden xs:inline">{isMuted ? "Audio Off" : "Audio On"}</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center z-10 min-h-[82vh] pt-28 pb-36 sm:pb-40 lg:pb-44">

        {/* ── LEFT COLUMN: Video Viewing Space ── */}
        <div className="lg:col-span-6 hidden lg:block min-h-[350px]" />

        {/* ── RIGHT COLUMN: Content Panel ── */}
        <div className="lg:col-span-6 flex flex-col justify-center items-start space-y-5 text-left z-20">

          {/* Avatar & Available badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3.5"
          >
            <div 
              className="relative group cursor-pointer" 
              onClick={() => scrollTo('about')}
              title="Click to view full profile"
            >
              <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-full p-[2px] bg-gradient-to-tr from-sky-400 via-indigo-500 to-emerald-400 shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform duration-300">
                <img 
                  src="/sayantan-avatar.jpg" 
                  alt="Sayantan Maji" 
                  className="w-full h-full object-cover object-[50%_14%] bg-white rounded-full border-2 border-white"
                />
              </div>
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#08090D] rounded-full animate-pulse" />
            </div>

            <div
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30"
              style={{ background: 'rgba(16, 185, 129, 0.14)' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-emerald-400">
                Available for Opportunities
              </span>
            </div>
          </motion.div>

          {/* Name heading */}
          <div className="space-y-2">
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.05]"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
              transition={{ duration:0.6, delay:0.6 }}
            >
              <span className="text-white">Hi, I'm</span>
              <br />
              <span
                className="glitch-text text-cyan-400"
                data-text="Sayantan Maji"
                style={{
                  textShadow:
                    '2px 0 rgba(239, 68, 68, 0.85), -2px 0 rgba(6, 182, 212, 0.85), 0 0 24px rgba(34, 211, 238, 0.35)',
                }}
              >
                Sayantan Maji
              </span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.div 
              className="text-lg sm:text-xl font-mono text-slate-300 max-w-xl mx-auto md:mx-0 leading-relaxed h-10"
              initial={{ opacity:0 }} animate={{ opacity:1 }}
              transition={{ duration:0.5, delay:0.7 }}
            >
              <TypeAnimation
                sequence={[
                  'Full Stack Engineer.',
                  1500,
                  'AI Systems Builder.',
                  1500,
                  'Open Source Contributor.',
                  1500
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-[#38BDF8] font-semibold"
              />
            </motion.div>
          </div>

          {/* Description */}
          <motion.div
            className="space-y-2.5 max-w-xl text-xs sm:text-sm leading-relaxed text-slate-100"
            initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }}
            transition={{ duration:0.5, delay:0.8 }}
          >
            <p className="text-white font-semibold">
              Hello, I’m <strong className="text-cyan-300 font-bold">Sayantan Maji</strong>, a Computer Science and Engineering student at{' '}
              <strong className="text-cyan-300 font-bold">Haldia Institute of Technology</strong>, specializing in scalable full-stack architecture and applied generative AI systems.
            </p>
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-normal">
              My engineering core revolves around designing resilient backend services and high-performance, component-driven user interfaces using modern stacks like <span className="text-cyan-300 font-mono text-xs font-semibold underline underline-offset-4 decoration-cyan-400/60">React</span>, <span className="text-cyan-300 font-mono text-xs font-semibold underline underline-offset-4 decoration-cyan-400/60">Node.js</span>, <span className="text-cyan-300 font-mono text-xs font-semibold underline underline-offset-4 decoration-cyan-400/60">Express</span>, and distributed database systems.
            </p>
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            className="flex flex-wrap gap-3 pt-1"
            initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }}
            transition={{ duration:0.5, delay:0.9 }}
          >
            <MagneticButton>
              <button 
                onMouseEnter={playHoverSound}
                onClick={() => { playClickSound(); scrollTo('projects'); }}
                className="flex items-center gap-2 text-xs sm:text-sm px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 cursor-pointer hover:scale-105"
                style={{ background: '#2563EB', color: '#FFFFFF', boxShadow: '0 4px 14px rgba(37,99,235,0.4)' }}>
                <span>View Projects</span>
                <FiArrowRight className="w-4 h-4" />
              </button>
            </MagneticButton>

            <MagneticButton>
              <a 
                onMouseEnter={playHoverSound}
                onClick={playClickSound}
                href="/Sayantan_Maji_Resume.pdf" download="Sayantan_Maji_Resume.pdf"
                className="flex items-center gap-2 text-xs sm:text-sm px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 cursor-pointer hover:scale-105 bg-slate-900/95 hover:bg-slate-800 text-white border border-slate-700/80">
                <FiDownload className="w-4 h-4 text-blue-400" />
                <span>Resume</span>
              </a>
            </MagneticButton>

            <MagneticButton>
              <button 
                onMouseEnter={playHoverSound}
                onClick={() => { playClickSound(); scrollTo('contact'); }}
                className="flex items-center gap-2 text-xs sm:text-sm px-4 py-2.5 rounded-xl font-semibold transition-all duration-300 cursor-pointer hover:scale-105 bg-slate-900/95 hover:bg-slate-800 text-white border border-slate-700/80">
                <FiMail className="w-4 h-4 text-blue-400" />
                <span>Contact Me</span>
              </button>
            </MagneticButton>
          </motion.div>

        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.5 }}
      >
        <span className="text-[10px] font-mono tracking-widest uppercase text-slate-400">Scroll</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-blue-500 to-transparent"
          animate={{ scaleY:[1,1.5,1], opacity:[0.5,1,0.5] }}
          transition={{ duration:2, repeat:Infinity }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;


