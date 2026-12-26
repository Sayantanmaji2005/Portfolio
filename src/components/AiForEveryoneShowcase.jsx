import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import {
  FiAward,
  FiCamera,
  FiExternalLink,
  FiFilm,
  FiPause,
  FiPlay,
  FiUsers,
  FiVolume2,
  FiVolumeX,
  FiX,
} from 'react-icons/fi';

const AI_TEAM_MOMENTS = [
  {
    src: '/projects/labintel/labintel_lims_portal.jpg',
    caption: 'LabIntel Multi-Tenant LIMS Build',
    tag: 'TEAM SPRINT · 10 DEVS',
    tilt: '-rotate-[1deg]',
  },
  {
    src: '/projects/labintel/labintel_ai_portal.jpg',
    caption: 'AI Clinical Co-Pilot & Report TTS',
    tag: 'GROQ · GEMINI OCR',
    tilt: 'rotate-[1.2deg]',
  },
  {
    src: '/projects/labintel/image14.jpg',
    caption: 'Precision Diagnostics Vision Pipeline',
    tag: 'ARCHITECTURE',
    tilt: '-rotate-[0.8deg]',
  },
  {
    src: '/projects/labintel/image17.jpg',
    caption: 'Cohort Demo Day Brand Identity',
    tag: 'PROJECT SHOWCASE',
    tilt: 'rotate-[1deg]',
  },
  {
    src: '/Ai-cirtificate.jpeg',
    caption: 'Certified AI Builder — Level II',
    tag: 'MAY 18, 2026',
    tilt: '-rotate-[1.2deg]',
  },
];

const AiForEveryoneShowcase = ({ isOpen, originRect, onClose }) => {
  const sheetRef = useRef(null);
  const textLineRefs = useRef([]);
  const videoRef = useRef(null);
  const videoStageRef = useRef(null);
  const closingRef = useRef(false);

  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [focusedPhoto, setFocusedPhoto] = useState(null);
  const [stageDims, setStageDims] = useState(null);

  const handleClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;

    const vid = videoRef.current;
    if (vid) {
      vid.pause();
    }

    const sheet = sheetRef.current;
    if (!sheet) {
      onClose?.();
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const top = originRect ? Math.max(0, originRect.top) : vh * 0.5;
    const right = originRect ? Math.max(0, vw - originRect.right) : vw * 0.5;
    const bottom = originRect ? Math.max(0, vh - originRect.bottom) : vh * 0.5;
    const left = originRect ? Math.max(0, originRect.left) : vw * 0.5;

    const anim = sheet.animate(
      [
        { clipPath: 'inset(0px 0px 0px 0px round 0px)' },
        { clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round 999px)` },
      ],
      {
        duration: 580,
        easing: 'cubic-bezier(0.76, 0, 0.18, 1)',
        fill: 'both',
      }
    );

    anim.onfinish = () => {
      onClose?.();
    };
  }, [onClose, originRect]);

  // Run Projects-style clip-path expand + masked editorial line stagger + sound video start
  useEffect(() => {
    if (!isOpen) return;
    closingRef.current = false;

    const sheet = sheetRef.current;
    if (sheet) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const top = originRect ? Math.max(0, originRect.top) : vh * 0.5;
      const right = originRect ? Math.max(0, vw - originRect.right) : vw * 0.5;
      const bottom = originRect ? Math.max(0, vh - originRect.bottom) : vh * 0.5;
      const left = originRect ? Math.max(0, originRect.left) : vw * 0.5;

      sheet.animate(
        [
          { clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round 999px)` },
          { clipPath: 'inset(0px 0px 0px 0px round 0px)' },
        ],
        {
          duration: 820,
          easing: 'cubic-bezier(0.76, 0, 0.18, 1)',
          fill: 'both',
        }
      );

      textLineRefs.current.forEach((lineEl, idx) => {
        if (!lineEl) return;
        lineEl.animate(
          [{ transform: 'translateY(110%)' }, { transform: 'translateY(0%)' }],
          {
            duration: 720,
            delay: 360 + idx * 70,
            easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
            fill: 'both',
          }
        );
      });
    }

    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid.muted = false;
      vid.play().catch(() => {
        vid.muted = true;
        setIsMuted(true);
        vid.play().catch(() => {});
      });
    }

    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);

    const stageEl = videoStageRef.current;
    let ro = null;
    if (stageEl && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver((entries) => {
        const rect = entries[0]?.contentRect;
        if (rect && rect.width > 0 && rect.height > 0) {
          setStageDims({ w: rect.width, h: rect.height });
        }
      });
      ro.observe(stageEl);
    }

    return () => {
      document.body.style.overflow = origOverflow;
      window.removeEventListener('keydown', onKeyDown);
      ro?.disconnect();
      if (vid) vid.pause();
    };
  }, [isOpen, originRect, handleClose]);

  const toggleSound = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !isMuted;
    vid.muted = nextMuted;
    if (!nextMuted && vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    }
    setIsMuted(nextMuted);
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div
      ref={sheetRef}
      className="fixed inset-0 z-[120] bg-[#FFFFFF] text-[#090B10] overflow-y-auto"
    >
      {/* Comic Halftone Dot Canvas Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-35 z-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(29, 78, 216, 0.14) 1.3px, transparent 1.3px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* Sticky Top Header Toolbar */}
      <div className="sticky top-0 z-30 flex items-center justify-between gap-3 px-4 sm:px-9 py-4 bg-white/95 backdrop-blur-md border-b-2 border-[#090B10]/15">
        <button
          type="button"
          onClick={handleClose}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-xs font-bold tracking-[0.08em] uppercase text-[#090B10] hover:bg-[#DC2626] hover:text-white transition-colors cursor-pointer"
          style={{ fontFamily: "'Kalam', cursive" }}
        >
          <FiX className="w-3.5 h-3.5" />
          <span>CLOSE / 閉じる</span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Top Sound Pill */}
          <button
            type="button"
            onClick={toggleSound}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-xs font-bold transition-all cursor-pointer ${
              isMuted
                ? 'bg-white text-[#090B10] hover:bg-slate-100'
                : 'bg-[#1D4ED8] text-white hover:bg-[#1e40af]'
            }`}
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            {isMuted ? <FiVolumeX className="w-3.5 h-3.5" /> : <FiVolume2 className="w-3.5 h-3.5" />}
            <span>{isMuted ? 'Sound OFF' : 'Sound ON'}</span>
          </button>

          <div
            className="hidden sm:flex items-center gap-3 text-xs font-bold tracking-[0.1em] uppercase text-[#1D4ED8]"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            <span>AI FOR EVERYONE</span>
            <span className="w-7 h-[2px] bg-[#DC2626]" />
            <span className="text-[#DC2626]">TEAM SHOWCASE</span>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-12">
        {/* Top Masked Intro & Meta Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 space-y-2.5">
            <div className="overflow-hidden">
              <div ref={(el) => (textLineRefs.current[0] = el)}>
                <span
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-xs font-bold tracking-wider uppercase text-[#DC2626]"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  <FiUsers className="w-3.5 h-3.5" />
                  <span>23 Mar 2026 – 09 May 2026 · Cohort Showcase</span>
                </span>
              </div>
            </div>

            <div className="overflow-hidden">
              <div ref={(el) => (textLineRefs.current[1] = el)}>
                <h2
                  className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#090B10] leading-[1.06]"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  <span className="text-[#DC2626]">AI For Everyone</span> ×{' '}
                  <span className="text-[#1D4ED8]">Team Moments</span>
                </h2>
              </div>
            </div>

            <div className="overflow-hidden">
              <div ref={(el) => (textLineRefs.current[2] = el)}>
                <p
                  className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  Built collaboratively with a 10-engineer cohort under mentor <strong className="text-[#090B10]">Soumyajit Das</strong> — shipping <strong className="text-[#1D4ED8]">LabIntel</strong> from concept to live production AI SaaS.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href="https://labintelorg.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#DC2626] hover:bg-[#b91c1c] text-white text-sm font-bold border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] transition-transform hover:-translate-y-0.5"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              <span>Explore Live LabIntel</span>
              <FiExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* ── LANDSCAPE AI.MP4 VIDEO PLAYER WITH ANIMATED 2D BLACK COMIC OUTLINE ── */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Animated 2D Comic Ink Outer Frame + Dashed Animated SVG Outline */}
          <div className="relative p-2.5 sm:p-4 rounded-[28px] bg-white border-[3px] border-[#090B10] shadow-[9px_9px_0px_#090B10]">
            {/* Living Animated 2D Hand-Drawn Dashed SVG Outline Around Video */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[8px] w-[calc(100%+16px)] h-[calc(100%+16px)]"
            >
              <motion.rect
                x="3"
                y="3"
                rx="30"
                width="calc(100% - 6px)"
                height="calc(100% - 6px)"
                fill="none"
                stroke="#090B10"
                strokeWidth="2.5"
                strokeDasharray="14 10"
                animate={{ strokeDashoffset: [0, -48] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
              />
            </svg>

            {/* Video Title Ribbon */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-2 border-b-[1.5px] border-[#090B10]/15 px-1">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#DC2626] border border-[#090B10] text-white flex items-center justify-center">
                  <FiFilm className="w-3.5 h-3.5" />
                </span>
                <span
                  className="text-sm sm:text-base font-bold text-[#090B10]"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  AI For Everyone — Cohort Showcase Film
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white hover:bg-red-50 border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-xs font-bold text-[#090B10] cursor-pointer"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {isPlaying ? <FiPause className="w-3.5 h-3.5 text-[#DC2626]" /> : <FiPlay className="w-3.5 h-3.5 text-[#DC2626]" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleSound}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-xs font-bold cursor-pointer transition-colors ${
                    isMuted
                      ? 'bg-white text-[#090B10] hover:bg-slate-100'
                      : 'bg-[#DC2626] text-white hover:bg-[#b91c1c]'
                  }`}
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {isMuted ? <FiVolumeX className="w-3.5 h-3.5" /> : <FiVolume2 className="w-3.5 h-3.5" />}
                  <span>{isMuted ? 'Sound OFF' : 'Sound ON'}</span>
                </button>
              </div>
            </div>

            {/* 16:9 Landscape Video Canvas (Rotates raw 9:16 sideways recording -90deg cleanly upright & full-bleed) */}
            <div
              ref={videoStageRef}
              className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#090B10] border-2 border-[#090B10]"
            >
              <video
                ref={videoRef}
                src="/ai.mp4"
                autoPlay
                loop
                playsInline
                preload="auto"
                onClick={togglePlay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: stageDims ? `${stageDims.h}px` : '56.25%',
                  height: stageDims ? `${stageDims.w}px` : '177.78%',
                  maxWidth: 'none',
                  maxHeight: 'none',
                  transform: 'translate(-50%, -50%) rotate(-90deg)',
                  objectFit: 'cover',
                }}
                className="cursor-pointer"
              />

              {/* Floating Sound Status Pill Bottom Right */}
              <button
                type="button"
                onClick={toggleSound}
                aria-label={isMuted ? 'Turn sound on' : 'Turn sound off'}
                className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-xs font-bold text-[#090B10] hover:scale-105 transition-transform cursor-pointer"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {isMuted ? (
                  <>
                    <FiVolumeX className="w-3.5 h-3.5 text-[#DC2626]" />
                    <span>Tap for Sound</span>
                  </>
                ) : (
                  <>
                    <FiVolume2 className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    <span>Audio Live</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* ── AI FOR EVERYONE TEAM & PROJECT SHOWCASE PHOTOS ── */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-blue-50 border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-[#1D4ED8]">
                <FiCamera className="w-4 h-4" />
              </span>
              <div>
                <h3
                  className="text-2xl sm:text-3xl font-bold text-[#090B10]"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  Unique Build Moments &amp; Team Gallery
                </h3>
                <p
                  className="text-xs sm:text-sm text-slate-600 font-bold"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  Project showcase moments from working together on AI For Everyone &amp; LabIntel
                </p>
              </div>
            </div>

            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-xs font-bold text-[#1D4ED8]"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              <FiAward className="w-3.5 h-3.5 text-[#DC2626]" />
              <span>Certified AI Builder L2</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {AI_TEAM_MOMENTS.map((item) => (
              <motion.button
                key={item.src}
                type="button"
                onClick={() => setFocusedPhoto((prev) => (prev === item.src ? null : item.src))}
                whileHover={{ y: -4, rotate: 0, scale: 1.015 }}
                className={`group text-left p-3 rounded-2xl bg-white border-2 border-[#090B10] shadow-[4px_4px_0px_#090B10] hover:shadow-[6px_6px_0px_#1D4ED8] transition-all cursor-pointer ${item.tilt}`}
              >
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#090B10]/70 bg-slate-100">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className={`w-full h-full object-cover transition-transform duration-300 ${
                      focusedPhoto === item.src ? 'scale-105' : 'group-hover:scale-105'
                    }`}
                  />
                </div>
                <div className="pt-2.5 px-1 flex items-center justify-between gap-2">
                  <span
                    className="text-sm font-bold text-[#090B10] truncate"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    {item.caption}
                  </span>
                  <span
                    className="shrink-0 px-2 py-0.5 rounded-md bg-red-50 border border-[#090B10]/60 text-[10px] font-bold text-[#DC2626]"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    {item.tag}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default AiForEveryoneShowcase;
