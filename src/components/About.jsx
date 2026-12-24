import { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  FiBookOpen,
  FiActivity,
  FiCpu,
  FiShield,
  FiUser,
  FiPenTool,
  FiMapPin,
  FiChevronDown,
  FiAward,
  FiCode,
  FiRotateCw,
} from 'react-icons/fi';

const specialties = [
  { name: 'React.js', color: 'bg-sky-50 text-sky-800 border-sky-200' },
  { name: 'Node.js', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  { name: 'Express.js', color: 'bg-indigo-50 text-indigo-800 border-indigo-200' },
  { name: 'MongoDB', color: 'bg-amber-50 text-amber-800 border-amber-200' },
  { name: 'JavaScript', color: 'bg-yellow-50 text-yellow-800 border-yellow-300' },
  { name: 'HTML5/CSS3', color: 'bg-orange-50 text-orange-800 border-orange-200' },
  { name: 'Groq AI', color: 'bg-pink-50 text-pink-800 border-pink-200' },
  { name: 'Supabase', color: 'bg-teal-50 text-teal-800 border-teal-200' },
];

/**
 * Photorealistic Drop-In Hanging PVC Smart ID Card & Woven Lanyard inside MacBook Display.
 * Drops down from the top pin with natural spring physics & pendulum swing when scrolled into view.
 */
const HangingIdCard = () => {
  const stageRef = useRef(null);
  const isInView = useInView(stageRef, { once: true, amount: 0.08 });
  const [isFlipped, setIsFlipped] = useState(false);
  const [glare, setGlare] = useState({ x: 35, y: 25, active: false });

  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const smoothTiltX = useSpring(tiltX, { stiffness: 190, damping: 18 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 190, damping: 18 });
  const swingFromDrag = useTransform(dragX, [-80, 80], [11, -11]);
  const smoothSwing = useSpring(swingFromDrag, { stiffness: 165, damping: 14 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tiltX.set(-(py - 0.5) * 12);
    tiltY.set((px - 0.5) * 14);
    setGlare({ x: Math.round(px * 100), y: Math.round(py * 100), active: true });
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    setGlare((g) => ({ ...g, active: false }));
  };

  return (
    <div
      ref={stageRef}
      className="relative flex flex-col items-center justify-start pt-0 pb-2 select-none w-full"
      style={{ perspective: 1100 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Top Fixed Metal Grommet Pin anchored cleanly to card ceiling */}
      <div className="w-9 h-2.5 rounded-b-full bg-gradient-to-b from-slate-300 to-slate-500 border-x border-b border-slate-500/60 shadow-sm flex items-center justify-center z-30 pointer-events-none">
        <span className="w-2.5 h-1 rounded-full bg-slate-700/80" />
      </div>

      {/* Drop-From-Top Assembly: Whole Lanyard + Clasp + Card drops & swings when scrolled into view */}
      <motion.div
        initial={{ y: -230, opacity: 0, rotateZ: -10 }}
        animate={
          isInView
            ? {
                y: 0,
                opacity: 1,
                rotateZ: [-10, 7, -4.5, 2.5, -1, 0],
              }
            : { y: -230, opacity: 0, rotateZ: -10 }
        }
        transition={{
          y: { type: 'spring', stiffness: 135, damping: 11, mass: 1.15, delay: 0.15 },
          opacity: { duration: 0.3, delay: 0.15 },
          rotateZ: { duration: 2.1, delay: 0.25, ease: 'easeOut' },
        }}
        style={{ transformOrigin: 'top center', willChange: 'transform' }}
        className="flex flex-col items-center w-full"
      >
        {/* ── Woven Nylon Lanyard Strap + Chrome Swivel Clasp ── */}
        <div className="relative flex flex-col items-center z-20 pointer-events-none -mt-0.5">
          <div
            className="w-10 h-11 relative flex items-center justify-center shadow-md border-x border-slate-900/20 overflow-hidden"
            style={{
              background:
                'repeating-linear-gradient(0deg, #172554 0px, #172554 2px, #1E3A8A 2px, #1E3A8A 4px)',
            }}
          >
            <div className="absolute inset-y-0 left-1 w-[1px] border-l border-dashed border-sky-200/45" />
            <div className="absolute inset-y-0 right-1 w-[1px] border-r border-dashed border-sky-200/45" />
            <span className="text-[6px] font-mono font-bold tracking-[0.24em] text-white/95 -rotate-90 whitespace-nowrap">
              HIT · DEV
            </span>
          </div>

          {/* Leatherette Rivet Crimp + Silver Swivel Clasp */}
          <div className="w-7 h-3 -mt-0.5 rounded-sm bg-gradient-to-b from-slate-800 to-slate-950 border border-slate-700 shadow flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-gradient-to-br from-slate-100 via-slate-300 to-slate-500 border border-slate-500 shadow-inner" />
          </div>
          <div className="w-4 h-3 -mt-0.5 rounded-md bg-gradient-to-r from-slate-300 via-white to-slate-400 border border-slate-500/70 shadow-sm flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-600/80" />
          </div>
          <div className="w-2.5 h-3.5 -mt-0.5 rounded-full border-[2.5px] border-slate-400 bg-transparent shadow-sm" />
        </div>

        {/* ── Continuous Gentle Idle Lanyard Sway + Drag ── */}
        <div
          className="animate-lanyard-sway -mt-2 w-full max-w-[246px]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <motion.div
            drag
            dragConstraints={{ left: -24, right: 24, top: -10, bottom: 20 }}
            dragElastic={0.22}
            dragSnapToOrigin
            whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
            whileHover={{ scale: 1.015 }}
            onDoubleClick={() => setIsFlipped((f) => !f)}
            style={{
              x: dragX,
              y: dragY,
              rotateZ: smoothSwing,
              rotateX: smoothTiltX,
              rotateY: smoothTiltY,
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
            className="relative cursor-grab"
          >
            {/* Ambient Cast Drop Shadow */}
            <div
              aria-hidden="true"
              className="absolute inset-x-3 top-4 -bottom-3 rounded-[24px] bg-slate-900/20 blur-xl pointer-events-none"
            />

            {/* Rigid Clear Frosted Polycarbonate Holder Outer Shell */}
            <div
              className="relative rounded-[22px] p-[6px] border border-white/85 shadow-[0_18px_38px_-10px_rgba(15,23,42,0.32),inset_0_1px_2px_rgba(255,255,255,0.95)]"
              style={{
                background: 'linear-gradient(145deg, rgba(241,245,249,0.94), rgba(226,232,240,0.82))',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Punched Euro Slot Cutout */}
              <div className="mx-auto w-12 h-2.5 rounded-full bg-slate-300/90 border border-slate-400/70 shadow-[inset_0_2px_4px_rgba(15,23,42,0.32)] mb-1.5" />

              {/* 3D Flip Container (Zero Z-Fighting: explicit Z offset + instant inactive face hide) */}
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 210, damping: 24 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative w-full"
              >
                {/* ── FRONT FACE OF PHYSICAL PVC SMART CARD ── */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'translateZ(4px)',
                    opacity: isFlipped ? 0 : 1,
                    visibility: isFlipped ? 'hidden' : 'visible',
                    transition: 'opacity 0.12s linear 0.12s, visibility 0s linear 0.15s',
                    background: 'linear-gradient(165deg, #FFFFFF 0%, #F8FAFC 62%, #EFF6FF 100%)',
                  }}
                  className="relative rounded-[15px] p-3 border border-slate-300/85 shadow-inner overflow-hidden"
                >
                  {/* Micro Security Dot Pattern + Holographic Ribbon */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.3]"
                    style={{
                      backgroundImage: 'radial-gradient(rgba(37,99,235,0.14) 0.7px, transparent 0.7px)',
                      backgroundSize: '8px 8px',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 right-0 h-1.5"
                    style={{
                      background:
                        'linear-gradient(90deg, #1D4ED8 0%, #0EA5E9 35%, #10B981 70%, #6366F1 100%)',
                    }}
                  />

                  {/* Hover-Only Subtle Laminated Glare */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-20"
                    style={{
                      opacity: glare.active ? 0.5 : 0,
                      background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.12) 35%, transparent 62%)`,
                    }}
                  />

                  {/* Top Institution & Access Level Header */}
                  <div className="relative z-10 flex items-center justify-between pt-1 mb-2">
                    <div>
                      <p className="text-[8.5px] font-mono font-extrabold tracking-[0.14em] uppercase text-slate-900 leading-none">
                        HALDIA INST. OF TECH
                      </p>
                      <p className="text-[7px] font-mono font-semibold text-blue-700 tracking-wider mt-0.5">
                        ENGINEER ACCESS PASS
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[8px] font-mono font-bold bg-emerald-50 border border-emerald-300 text-emerald-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      2027
                    </span>
                  </div>

                  {/* Brushed Gold EMV Smart Chip + NFC + Holo Foil Seal */}
                  <div className="relative z-10 flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <svg className="w-7 h-5 rounded-[4px] shadow-xs border border-amber-600/50" viewBox="0 0 36 26" aria-hidden="true">
                        <defs>
                          <linearGradient id="emvGold" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#FDE68A" />
                            <stop offset="50%" stopColor="#F59E0B" />
                            <stop offset="100%" stopColor="#D97706" />
                          </linearGradient>
                        </defs>
                        <rect width="36" height="26" rx="3" fill="url(#emvGold)" />
                        <path d="M12 0 V26 M24 0 V26 M0 9 H12 M24 9 H36 M0 17 H12 M24 17 H36 M12 13 H24" stroke="#92400E" strokeWidth="1" fill="none" opacity="0.7" />
                      </svg>
                      <svg className="w-4 h-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M6 16a6 6 0 0 1 0-8" strokeLinecap="round" />
                        <path d="M10 19a10 10 0 0 1 0-14" strokeLinecap="round" />
                        <path d="M14 21a13 13 0 0 1 0-18" strokeLinecap="round" />
                      </svg>
                    </div>

                    <div
                      className="w-6 h-6 rounded-full border border-white shadow-inner flex items-center justify-center text-[6.5px] font-mono font-black text-slate-800"
                      style={{
                        background:
                          'conic-gradient(from 45deg, #bae6fd, #e9d5ff, #fde68a, #a7f3d0, #bae6fd)',
                      }}
                      title="Security Hologram"
                    >
                      SM
                    </div>
                  </div>

                  {/* Crisp Laminated Photo Frame */}
                  <div className="relative z-10 mx-auto w-full aspect-[4/3.8] rounded-xl overflow-hidden border border-slate-300 shadow-sm mb-2 bg-slate-900">
                    <img
                      src="/sayanpic.png"
                      alt="Sayantan Maji"
                      draggable={false}
                      className="w-full h-full object-cover object-top pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <div className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between">
                      <span className="px-1.5 py-0.5 rounded bg-white/95 text-[8.5px] font-mono font-extrabold text-slate-950 shadow-xs">
                        B.TECH CSE
                      </span>
                      <span className="text-[8.5px] font-mono text-white font-semibold">
                        CGPA 7.28
                      </span>
                    </div>
                  </div>

                  {/* Cardholder Identity + Cursive Signature */}
                  <div className="relative z-10 text-left flex items-end justify-between gap-2">
                    <div>
                      <h4
                        className="text-[15px] font-extrabold tracking-tight text-slate-950 leading-tight"
                        style={{ fontFamily: 'Inter Tight, Outfit, sans-serif' }}
                      >
                        Sayantan Maji
                      </h4>
                      <p className="text-[10px] font-bold text-blue-700 leading-tight mt-0.5">
                        Full-Stack &amp; AI Builder
                      </p>
                    </div>
                    <span
                      className="text-xs italic font-semibold text-slate-700 shrink-0"
                      style={{ fontFamily: 'Newsreader, Georgia, serif' }}
                    >
                      S. Maji
                    </span>
                  </div>

                  {/* Bottom Code-128 Barcode + Serial Number */}
                  <div className="relative z-10 mt-2 pt-2 border-t border-slate-200/90 flex items-center justify-between gap-2">
                    <svg className="h-3.5 w-24 text-slate-900 opacity-85" viewBox="0 0 120 24" fill="currentColor" aria-hidden="true">
                      <rect x="0" y="2" width="3" height="20" />
                      <rect x="5" y="2" width="1.5" height="20" />
                      <rect x="9" y="2" width="4" height="20" />
                      <rect x="16" y="2" width="2" height="20" />
                      <rect x="21" y="2" width="1" height="20" />
                      <rect x="25" y="2" width="3.5" height="20" />
                      <rect x="31" y="2" width="1.5" height="20" />
                      <rect x="36" y="2" width="4" height="20" />
                      <rect x="43" y="2" width="2" height="20" />
                      <rect x="48" y="2" width="1.5" height="20" />
                      <rect x="53" y="2" width="3" height="20" />
                      <rect x="59" y="2" width="2" height="20" />
                      <rect x="65" y="2" width="4" height="20" />
                      <rect x="72" y="2" width="1.5" height="20" />
                      <rect x="77" y="2" width="3" height="20" />
                      <rect x="83" y="2" width="2" height="20" />
                      <rect x="89" y="2" width="4" height="20" />
                      <rect x="96" y="2" width="1.5" height="20" />
                      <rect x="102" y="2" width="3.5" height="20" />
                      <rect x="109" y="2" width="2" height="20" />
                      <rect x="115" y="2" width="3" height="20" />
                    </svg>
                    <span className="text-[8.5px] font-mono font-bold text-slate-700">
                      ID: SM-2027
                    </span>
                  </div>
                </div>

                {/* ── BACK FACE OF PHYSICAL PVC CARD (Rotated 180deg) ── */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg) translateZ(4px)',
                    opacity: isFlipped ? 1 : 0,
                    visibility: isFlipped ? 'visible' : 'hidden',
                    transition: 'opacity 0.12s linear 0.12s, visibility 0s linear 0.15s',
                    background: 'linear-gradient(165deg, #F8FAFC 0%, #EFF6FF 100%)',
                  }}
                  className="absolute inset-0 rounded-[15px] border border-slate-300/85 shadow-inner overflow-hidden flex flex-col justify-between p-3 text-left"
                >
                  <div>
                    <div className="-mx-3 mt-1 h-7 bg-[#141519] shadow-inner flex items-center justify-end px-3">
                      <span className="text-[6.5px] font-mono tracking-widest text-slate-400">
                        HICO MAGNETIC STRIPE
                      </span>
                    </div>

                    <div className="mt-3">
                      <span className="text-[7.5px] font-mono uppercase text-slate-500 font-bold block mb-1">
                        Holder Signature
                      </span>
                      <div className="h-7 rounded bg-white border border-slate-300/80 px-2 flex items-center justify-between">
                        <span
                          className="text-sm italic font-semibold text-slate-800"
                          style={{ fontFamily: 'Newsreader, Georgia, serif' }}
                        >
                          Sayantan Maji
                        </span>
                        <span className="text-[8px] font-mono text-emerald-700 font-bold">VERIFIED</span>
                      </div>
                    </div>

                    <div className="mt-3 space-y-1.5 text-[8.5px] leading-relaxed text-slate-600 font-medium">
                      <p>
                        <strong className="text-slate-900">Department:</strong> B.Tech Computer Science &amp; Engineering (2023–2027)
                      </p>
                      <p>
                        <strong className="text-slate-900">Credentials:</strong> Certified AI Builder L2 · C-DAC Full Stack &amp; Java
                      </p>
                      <p>
                        <strong className="text-slate-900">Campus:</strong> Haldia Institute of Technology, Haldia – 721657
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
                    <svg className="w-8 h-8 text-slate-900" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M3 3h7v7H3V3zm2 2v3h3V5H5zm9-2h7v7h-7V3zm2 2v3h3V5h-3zM3 14h7v7H3v-7zm2 2v3h3v-3H5zm9-2h2v2h-2v-2zm3 0h4v2h-4v-2zm-3 3h4v4h-4v-4zm5 2h2v2h-2v-2zm-2-5h2v2h-2v-2z" />
                    </svg>
                    <div className="text-right">
                      <p className="text-[8px] font-mono font-bold text-slate-800">ISSUED BY SM ARCHIVE</p>
                      <p className="text-[7px] font-mono text-slate-500">Valid through June 2027</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Flip & Hint Controls */}
        <div className="mt-2.5 flex items-center gap-2.5">
          <span className="text-[10px] font-mono text-slate-500 font-semibold">
            Drag or tilt card
          </span>
          <button
            type="button"
            onClick={() => setIsFlipped((f) => !f)}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-slate-300 hover:border-blue-600 text-slate-700 hover:text-blue-700 text-[10px] font-mono font-bold shadow-xs transition-colors cursor-pointer"
          >
            <FiRotateCw className="w-2.5 h-2.5" />
            <span>{isFlipped ? 'Front' : 'Flip Back'}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const About = () => {
  const macStageRef = useRef(null);
  const screenScrollRef = useRef(null);
  const [hasScrolledScreen, setHasScrolledScreen] = useState(false);
  const [activeTab, setActiveTab] = useState('mac-story');

  // Opens smoothly and completes before reaching center so text is always crisp & flat (0deg)
  const { scrollYProgress } = useScroll({
    target: macStageRef,
    offset: ['start 92%', 'start 42%'],
  });
  const smoothOpen = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.3,
  });

  const lidRotateX = useTransform(smoothOpen, [0, 1], [-42, 0]);
  const macScale = useTransform(smoothOpen, [0, 1], [0.95, 1]);
  const screenOpacity = useTransform(smoothOpen, [0, 0.45], [0.85, 1]);
  const baseOpacity = useTransform(smoothOpen, [0, 0.4], [0.8, 1]);

  const scrollInsideMac = (targetId) => {
    setActiveTab(targetId);
    const container = screenScrollRef.current;
    const el = document.getElementById(targetId);
    if (container && el) {
      container.scrollTo({
        top: Math.max(0, el.offsetTop - 24),
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="about"
      className="py-20 sm:py-24 relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8"
    >
      {/* Outer Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="text-left mb-10 sm:mb-12"
      >
        <span className="section-label">01 // Profile</span>
        <h3
          className="text-3xl sm:text-5xl md:text-6xl font-black mt-2 mb-3 tracking-tight text-slate-900"
          style={{ fontFamily: 'Syne, Outfit, sans-serif' }}
        >
          <span className="text-gradient">About</span>
          <span> Sayantan</span>
        </h3>
        <p className="text-sm sm:text-lg max-w-2xl leading-relaxed text-slate-600 font-medium">
          Interactive MacBook developer profile showcasing engineering focus, academic standing, and verifiable identity pass.
        </p>
      </motion.div>

      {/* ─────────────────────────────────────────────────────────────
          APPLE STUDIO MACBOOK WORKSPACE FRAME
         ───────────────────────────────────────────────────────────── */}
      <div
        ref={macStageRef}
        className="max-w-6xl mx-auto"
        style={{ perspective: '1600px' }}
      >
        <motion.div
          style={{ scale: macScale, willChange: 'transform' }}
          className="w-full"
        >
          {/* MacBook Lid Hinged at Bottom Edge */}
          <motion.div
            style={{
              rotateX: lidRotateX,
              transformOrigin: 'bottom center',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
            className="mx-auto w-[98%] sm:w-[94%] rounded-t-[16px] sm:rounded-t-[34px] p-[2px] sm:p-[3px] bg-gradient-to-b from-[#E5E7EB] via-[#CBD5E1] to-[#94A3B8] shadow-[0_24px_64px_-18px_rgba(15,23,42,0.28)]"
          >
            {/* Precision Black Glass Display Bezel */}
            <div className="rounded-t-[14px] sm:rounded-t-[31px] bg-[#0B0C10] px-2 sm:px-6 pt-3.5 sm:pt-7 pb-2 sm:pb-4 relative">
              {/* Camera Dot */}
              <div className="absolute top-1.5 sm:top-2.5 left-1/2 -translate-x-1/2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 rounded-full bg-[#181A20] border border-slate-700 flex items-center justify-center">
                  <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 rounded-full bg-emerald-400/90" />
                </span>
              </div>

              {/* ── CRISP HIGH-CONTRAST LIGHT MACBOOK DISPLAY ── */}
              <motion.div
                style={{ opacity: screenOpacity }}
                className="relative rounded-md sm:rounded-xl overflow-hidden bg-white border border-slate-200 shadow-inner"
              >
                {/* Clean macOS Browser Toolbar */}
                <div className="sticky top-0 z-30 flex items-center justify-between gap-2 px-2.5 sm:px-6 py-2 sm:py-3 bg-[#F8FAFC] border-b border-slate-200">
                  <div className="hidden xs:flex items-center gap-2 shrink-0">
                    <div className="flex items-center gap-1 sm:gap-1.5">
                      <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FF5F56]" />
                      <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FFBD2E]" />
                      <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#27C93F]" />
                    </div>
                    <span className="ml-1.5 px-2.5 py-0.5 rounded-lg bg-white border border-slate-200 text-[10px] sm:text-[11px] font-mono font-semibold text-slate-700 hidden md:inline shadow-xs">
                      sayantanmaji.dev/profile
                    </span>
                  </div>

                  {/* Clean Segmented Tabs (widescreen scrollable on ultra-narrow screens) */}
                  <div className="flex items-center gap-0.5 sm:gap-1 p-0.5 sm:p-1 rounded-xl bg-slate-200/70 text-[10px] sm:text-[11px] font-bold overflow-x-auto no-scrollbar mx-auto xs:mx-0">
                    {[
                      { id: 'mac-story', label: 'Overview' },
                      { id: 'mac-id-card', label: 'ID Pass', mobileOnly: true },
                      { id: 'mac-academics', label: 'Academics' },
                      { id: 'mac-registry', label: 'Personal' },
                    ].map((tab) => {
                      const active = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => scrollInsideMac(tab.id)}
                          className={`${tab.mobileOnly ? 'lg:hidden' : ''} px-2.5 sm:px-3 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-white text-slate-950 shadow-xs'
                              : 'text-slate-600 hover:text-slate-950'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Crisp Scrollable Display Content (Widescreen Laptop Height on Mobile, Scrollbar Hidden) */}
                <div
                  ref={screenScrollRef}
                  onScroll={(e) => {
                    const top = e.currentTarget.scrollTop;
                    if (top > 24 && !hasScrolledScreen) setHasScrolledScreen(true);
                    if (top < 220) setActiveTab('mac-story');
                    else if (top < 470) setActiveTab('mac-academics');
                    else setActiveTab('mac-registry');
                  }}
                  className="h-[290px] sm:h-[520px] lg:h-[620px] overflow-y-auto overscroll-contain macbook-scroll bg-[#F8FAFC] px-3.5 sm:px-8 lg:px-10 py-4 sm:py-8 space-y-6 sm:space-y-8 text-slate-900 relative"
                >
                  {/* ── SECTION 1: Executive Overview + Story/Mission/Values + Hanging ID Card ── */}
                  <div
                    id="mac-story"
                    className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start pb-6 sm:pb-8 border-b border-slate-200"
                  >
                    {/* Left Column (7 Cols) */}
                    <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                      <div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200 mb-2 sm:mb-3">
                          <FiCode className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          FULL-STACK &amp; APPLIED AI ENGINEER
                        </span>
                        <h4
                          className="text-lg sm:text-3xl font-extrabold tracking-tight text-slate-950 leading-[1.18]"
                          style={{ fontFamily: 'Inter Tight, Plus Jakarta Sans, sans-serif' }}
                        >
                          Building scalable web platforms, diagnostic AI systems, and reliable cloud products from Haldia.
                        </h4>
                        <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-slate-700 font-normal">
                          Computer Science Engineering undergraduate at{' '}
                          <strong className="font-bold text-slate-950">Haldia Institute of Technology (2023–2027)</strong>{' '}
                          focused on clean full-stack architecture, Groq &amp; Gemini LLM pipelines, and production-ready MERN applications.
                        </p>
                      </div>

                      {/* Clean 3-Card Story / Mission / Craft Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3.5">
                        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1.5 border-t-[3px] border-t-blue-600">
                          <h5 className="text-xs font-extrabold uppercase tracking-wider text-blue-700 font-mono">
                            Background
                          </h5>
                          <p className="text-[12.5px] leading-relaxed text-slate-700">
                            Hands-on internships at <strong className="text-slate-950">AI For Everyone</strong> &amp;{' '}
                            <strong className="text-slate-950">C-DAC Kolkata</strong>.
                          </p>
                        </div>

                        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1.5 border-t-[3px] border-t-emerald-600">
                          <h5 className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 font-mono">
                            Engineering
                          </h5>
                          <p className="text-[12.5px] leading-relaxed text-slate-700">
                            End-to-end delivery with React, Node.js, PostgreSQL RLS, MongoDB &amp; Vision OCR.
                          </p>
                        </div>

                        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1.5 border-t-[3px] border-t-violet-600">
                          <h5 className="text-xs font-extrabold uppercase tracking-wider text-violet-700 font-mono">
                            Craft
                          </h5>
                          <p className="text-[12.5px] leading-relaxed text-slate-700">
                            Fast APIs, multi-tenant data safety, and intuitive responsive interfaces.
                          </p>
                        </div>
                      </div>

                      {/* crisp Key Fact Strip */}
                      <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                        <span className="flex items-center gap-1.5 text-slate-800 font-semibold">
                          <FiMapPin className="text-rose-600" /> Haldia, West Bengal · India
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold">
                          Graduation: June 2027
                        </span>
                      </div>
                    </div>

                    {/* Right Column: Interactive Drop-In Hanging ID Badge (5 Cols) */}
                    <div
                      id="mac-id-card"
                      className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-slate-100/80 to-blue-50/50 border border-slate-200 px-3 sm:px-4 pb-4 pt-0 flex flex-col items-center justify-center shadow-xs overflow-hidden"
                    >
                      <HangingIdCard />
                    </div>
                  </div>

                  {/* ── SECTION 2: Crisp Bento Grid — Academics, Core Stack & Milestones ── */}
                  <div id="mac-academics" className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* CGPA Card */}
                    <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider font-mono">
                          <FiShield className="w-4 h-4" />
                          <span>Academics</span>
                        </div>
                        <p className="text-xs font-semibold text-slate-600">
                          B.Tech CSE Cumulative GPA
                        </p>
                        <div className="py-2 flex items-baseline gap-2">
                          <span
                            className="text-5xl font-black tracking-tight text-emerald-700"
                            style={{ fontFamily: 'Inter Tight, sans-serif' }}
                          >
                            7.28
                          </span>
                          <span className="text-base font-mono text-slate-500 font-bold">
                            / 10
                          </span>
                        </div>
                      </div>
                      <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-mono text-slate-700 font-semibold">
                        <span>Class XII: 64.80%</span>
                        <span>Class X: 92.60%</span>
                      </div>
                    </div>

                    {/* Core Stack Card */}
                    <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-blue-700 font-bold text-xs uppercase tracking-wider font-mono">
                          <FiActivity className="w-4 h-4" />
                          <span>Core Tech Stack</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {specialties.map((s) => (
                            <span
                              key={s.name}
                              className={`px-2.5 py-1 rounded-lg border text-xs font-mono font-bold ${s.color}`}
                            >
                              {s.name}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 font-medium pt-3 mt-3 border-t border-slate-200">
                        Production engineering with MERN &amp; LLM orchestration.
                      </p>
                    </div>

                    {/* Milestones Card */}
                    <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-violet-700 font-bold text-xs uppercase tracking-wider font-mono">
                          <FiAward className="w-4 h-4" />
                          <span>Key Milestones</span>
                        </div>
                        <div className="space-y-3">
                          {[
                            { label: 'Internships', value: '02', sub: 'AI For Everyone & C-DAC', color: 'text-blue-700' },
                            { label: 'Credentials', value: '02', sub: 'AI Builder L2 & Java Cluster', color: 'text-emerald-700' },
                            { label: 'Live Builds', value: '07+', sub: 'LabIntel · ApnaBite · SeedMart', color: 'text-indigo-700' },
                          ].map((m) => (
                            <div
                              key={m.label}
                              className="flex items-center justify-between border-b border-slate-100 pb-2 last:border-0 last:pb-0"
                            >
                              <div>
                                <p className="text-xs font-bold text-slate-900">{m.label}</p>
                                <p className="text-[11px] text-slate-600">{m.sub}</p>
                              </div>
                              <p className={`text-xl font-black font-mono ${m.color}`}>
                                {m.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ── SECTION 3: Personal Info & Beyond Code ── */}
                  <div id="mac-registry" className="grid grid-cols-1 md:grid-cols-12 gap-5 pb-4">
                    {/* Personal Registry */}
                    <div className="md:col-span-7 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-wider font-mono">
                          <FiUser className="w-4 h-4 text-blue-700" />
                          <span>Personal Details</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-[13px]">
                          <div className="space-y-2">
                            <p className="text-slate-600">
                              DOB: <strong className="text-slate-950 font-bold">15 Apr 2005</strong>
                            </p>
                            <p className="text-slate-600">
                              Languages: <strong className="text-slate-950 font-bold">Hindi, English, Bengali</strong>
                            </p>
                            <p className="text-slate-600">
                              Gender: <strong className="text-slate-950 font-bold">Male · Single</strong>
                            </p>
                          </div>

                          <div className="space-y-2.5 text-xs">
                            <div>
                              <span className="text-[10.5px] font-mono uppercase tracking-wider text-blue-700 font-bold block mb-0.5">
                                Campus Address
                              </span>
                              <p className="text-slate-700 font-medium leading-relaxed">
                                Haldia, West Bengal – 721657
                              </p>
                            </div>
                            <div>
                              <span className="text-[10.5px] font-mono uppercase tracking-wider text-blue-700 font-bold block mb-0.5">
                                Permanent Address
                              </span>
                              <p className="text-slate-700 font-medium leading-relaxed">
                                Dingal, Debra, Paschim Medinipur – 721160
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs font-mono text-slate-800 font-semibold pt-3 mt-4 border-t border-slate-200">
                        +91 9002761536 / +91 9474405133 · sayantanmaji2005@gmail.com
                      </p>
                    </div>

                    {/* Hobbies & Interests */}
                    <div className="md:col-span-5 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-3">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-wider font-mono">
                          <FiBookOpen className="w-4 h-4 text-rose-600" />
                          <span>Hobbies &amp; Interests</span>
                        </div>

                        <div className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50/80">
                          <div className="p-2 rounded-lg bg-blue-100 text-blue-700">
                            <FiCpu className="w-4 h-4" />
                          </div>
                          <div>
                            <h5 className="text-xs font-bold text-slate-950">Football</h5>
                            <p className="text-[11.5px] text-slate-600">
                              Team coordination, focus &amp; strategy.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50/80">
                          <div className="p-2 rounded-lg bg-violet-100 text-violet-700">
                            <FiPenTool className="w-4 h-4" />
                          </div>
                          <div>
                            <h5 className="text-xs font-bold text-slate-950">Painting &amp; Sketching</h5>
                            <p className="text-[11.5px] text-slate-600">
                              Visual thinking &amp; UI composition.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Subtle Floating Scroll Hint inside MacBook Display */}
                {!hasScrolledScreen && (
                  <button
                    type="button"
                    onClick={() => scrollInsideMac('mac-academics')}
                    className="absolute bottom-3.5 right-4 z-30 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 text-white text-[11px] font-mono font-semibold shadow-lg hover:bg-blue-700 transition-colors cursor-pointer"
                  >
                    <span>Scroll display</span>
                    <FiChevronDown className="w-3.5 h-3.5 animate-bounce" />
                  </button>
                )}
              </motion.div>

              {/* Bottom Black Chin with Crisp Silver Wordmark */}
              <div className="pt-1.5 sm:pt-3 pb-0.5 text-center">
                <span
                  className="text-[9.5px] sm:text-xs font-semibold tracking-wide select-none"
                  style={{ color: '#CBD5E1' }}
                >
                  MacBook Pro
                </span>
              </div>
            </div>
          </motion.div>

          {/* Unibody Silver Aluminum Base Lip + Thumb-Notch */}
          <motion.div
            style={{ opacity: baseOpacity }}
            className="relative mx-auto w-full h-2.5 sm:h-4 rounded-b-lg sm:rounded-b-2xl bg-gradient-to-b from-[#E2E8F0] via-[#CBD5E1] to-[#94A3B8] shadow-[0_14px_30px_-10px_rgba(15,23,42,0.3)] border-t border-white/70"
          >
            <div className="mx-auto w-14 sm:w-28 h-1 sm:h-2 rounded-b-md sm:rounded-b-lg bg-gradient-to-b from-[#94A3B8] to-[#CBD5E1] shadow-inner" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
