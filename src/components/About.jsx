import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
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
 * Drops down from the top pin with natural spring physics & pendulum swing once the lid opens.
 */
const HangingIdCard = ({ readyToDrop = true }) => {
  const stageRef = useRef(null);
  const isInView = useInView(stageRef, { once: true, amount: 0.08 });
  const shouldDrop = isInView && readyToDrop;
  const [isFlipped, setIsFlipped] = useState(false);

  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const glareX = useMotionValue(35);
  const glareY = useMotionValue(25);
  const glareOpacity = useMotionValue(0);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.12) 35%, transparent 62%)`;

  const smoothTiltX = useSpring(tiltX, { stiffness: 210, damping: 20 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 210, damping: 20 });
  const swingFromDrag = useTransform(dragX, [-80, 80], [11, -11]);
  const smoothSwing = useSpring(swingFromDrag, { stiffness: 175, damping: 16 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tiltX.set(-(py - 0.5) * 12);
    tiltY.set((px - 0.5) * 14);
    glareX.set(Math.round(px * 100));
    glareY.set(Math.round(py * 100));
    glareOpacity.set(0.5);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    glareOpacity.set(0);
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

      {/* Drop-From-Top Assembly: Whole Lanyard + Clasp + Card drops & swings once MacBook lid opens */}
      <motion.div
        initial={{ y: -230, opacity: 0, rotateZ: -10 }}
        animate={
          shouldDrop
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
            data-no-orbit="true"
            style={{
              x: dragX,
              y: dragY,
              rotateZ: smoothSwing,
              rotateX: smoothTiltX,
              rotateY: smoothTiltY,
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
            className="relative cursor-grab touch-none"
          >
            {/* Ambient Cast Drop Shadow (Zero GPU blur overhead) */}
            <div
              aria-hidden="true"
              className="absolute inset-x-2 top-5 -bottom-4 rounded-[24px] pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(15,23,42,0.22) 0%, transparent 72%)',
              }}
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

                  {/* Hover-Only Subtle Laminated Glare (Zero React Re-renders) */}
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20"
                    style={{
                      opacity: glareOpacity,
                      background: glareBg,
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
                  <div className="relative z-10 mx-auto w-full aspect-[4/3.8] rounded-xl overflow-hidden border border-slate-300 shadow-sm mb-2 bg-white">
                    <img
                      src="/sayantan-avatar.jpg"
                      alt="Sayantan Maji"
                      draggable={false}
                      className="w-full h-full object-cover object-[50%_14%] pointer-events-none"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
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

const MacBookKeyboardDeck = () => {
  return (
    <div
      className="relative w-full h-full rounded-t-[4px] sm:rounded-t-[6px] rounded-b-[16px] sm:rounded-b-[30px]"
      style={{
        transformOrigin: '50% 0% 0px',
        transform: 'rotateX(76deg)',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Top Brushed Aluminum Keyboard Surface — exact mirror unibody shell of upper lid */}
      <div
        className="absolute inset-0 rounded-t-[4px] sm:rounded-t-[6px] rounded-b-[16px] sm:rounded-b-[30px] border border-slate-400/80 px-4 sm:px-10 md:px-14 pt-3 sm:pt-7 pb-4 sm:pb-8 flex flex-col justify-between items-center"
        style={{
          backfaceVisibility: 'hidden',
          transform: 'translateZ(5px)',
          background: 'linear-gradient(180deg, #CBD5E1 0%, #E5E7EB 38%, #D1D5DB 100%)',
        }}
      >
        {/* Rear Anodized Clutch Exhaust Strip */}
        <div className="w-[74%] h-1.5 sm:h-2.5 rounded-full bg-[#111318] opacity-90" />

        {/* Middle: Left Speaker + GPU-Optimized Recessed 6-Row Keyboard Matrix + Right Speaker */}
        <div className="w-full flex items-stretch justify-center gap-3 sm:gap-5 my-auto py-2 sm:py-4">
          {/* Left Speaker Grille */}
          <div
            className="hidden sm:block w-10 md:w-14 rounded-lg border border-slate-400/40 opacity-55"
            style={{
              backgroundImage: 'radial-gradient(#1E293B 0.85px, transparent 0.85px)',
              backgroundSize: '4px 4px',
            }}
          />

          {/* Recessed Chiclet Keyboard Well (CSS-grid rows instead of 74 shadowed DOM nodes for 120fps 3D) */}
          <div className="flex-1 max-w-[580px] rounded-lg sm:rounded-xl bg-[#12151C] border border-slate-700/70 p-2 sm:p-3.5 space-y-1 sm:space-y-2">
            {[0, 1, 2, 3, 4].map((row) => (
              <div
                key={row}
                className={`${row === 0 ? 'h-2 sm:h-3 md:h-3.5' : 'h-2.5 sm:h-5 md:h-6'} w-full rounded-[2px]`}
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, #090B10 0%, #090B10 6.2%, #181C26 6.2%, #181C26 7.1%)',
                }}
              />
            ))}
            {/* Bottom Modifier + Spacebar Row */}
            <div className="h-2.5 sm:h-5 md:h-6 flex items-center gap-1 sm:gap-1.5">
              <div
                className="flex-1 h-full rounded-[2px]"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, #090B10 0%, #090B10 21%, #181C26 21%, #181C26 25%)',
                }}
              />
              <div className="flex-[2.2] h-full rounded-[3px] bg-[#090B10] border-t border-slate-700/40" />
              <div
                className="flex-1 h-full rounded-[2px]"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, #090B10 0%, #090B10 21%, #181C26 21%, #181C26 25%)',
                }}
              />
            </div>
          </div>

          {/* Right Speaker Grille */}
          <div
            className="hidden sm:block w-10 md:w-14 rounded-lg border border-slate-400/40 opacity-55"
            style={{
              backgroundImage: 'radial-gradient(#1E293B 0.85px, transparent 0.85px)',
              backgroundSize: '4px 4px',
            }}
          />
        </div>

        {/* Lower Oversized Glass Force Touch Trackpad + Student Vinyl Palm-Rest Stickers */}
        <div className="relative w-full flex flex-col items-center gap-2 sm:gap-3">
          {/* Left Palm-Rest Sticker (MARVEL) */}
          <img
            src="/sticker-marvel.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute left-[4%] sm:left-[7%] top-1/2 -translate-y-1/2 w-10 sm:w-20 md:w-24 -rotate-[5deg] drop-shadow-[0_2px_4px_rgba(15,23,42,0.28)]"
          />
          {/* Right Palm-Rest Sticker (Spider Emblem) */}
          <img
            src="/sticker-spidey-emblem.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute right-[6%] sm:right-[9%] top-1/2 -translate-y-1/2 w-6 sm:w-10 md:w-12 rotate-[9deg] drop-shadow-[0_2px_4px_rgba(15,23,42,0.26)]"
          />
          <div className="w-[42%] max-w-[300px] h-[72px] sm:h-[135px] md:h-[170px] rounded-xl bg-gradient-to-b from-[#E2E8F0] to-[#CBD5E1] border border-slate-400/80" />
          <div className="w-16 sm:w-28 h-1 sm:h-1.5 rounded-full bg-slate-500/45" />
        </div>
      </div>

      {/* Underside Aluminum Chassis Plate (Exact match for upper lid outer shell) */}
      <div
        className="pointer-events-none absolute inset-0 rounded-t-[4px] sm:rounded-t-[6px] rounded-b-[16px] sm:rounded-b-[30px] border border-slate-400/80 flex flex-col items-center justify-between p-6 sm:p-10"
        style={{
          backfaceVisibility: 'hidden',
          transform: 'rotateY(180deg) translateZ(5px)',
          background: 'linear-gradient(145deg, #F1F5F9 0%, #CBD5E1 48%, #94A3B8 100%)',
        }}
      >
        <div className="w-full flex items-center justify-between px-4 sm:px-10">
          <span className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-slate-800 border border-slate-600" />
          <span className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-slate-800 border border-slate-600" />
        </div>
        <div className="text-center">
          <span className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] uppercase text-slate-700/75 block">
            MacBook Pro · Precision Unibody
          </span>
          <span className="text-[9px] font-mono text-slate-600/70">
            Engineered by Sayantan Maji
          </span>
        </div>
        <div className="w-full flex items-center justify-between px-4 sm:px-10">
          <span className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-slate-800 border border-slate-600" />
          <span className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-slate-800 border border-slate-600" />
        </div>
      </div>

      {/* Front Aluminum Lip with Thumb-Notch (10px slab matching lid edge) */}
      <div
        className="pointer-events-none absolute left-2 right-2 sm:left-5 sm:right-5 -bottom-[5px] h-[10px] flex items-center justify-center border-b border-slate-500/60"
        style={{
          transform: 'rotateX(-90deg)',
          background: 'linear-gradient(180deg, #E2E8F0 0%, #94A3B8 100%)',
        }}
      >
        <div className="w-16 sm:w-28 h-1 rounded-b-md bg-slate-600/75" />
      </div>

      {/* Left Chassis Thickness + Thunderbolt Ports */}
      <div
        className="pointer-events-none absolute top-1 bottom-4 sm:bottom-6 -left-[5px] w-[10px] flex flex-col items-center justify-center gap-3 border-y border-slate-400"
        style={{
          transform: 'rotateY(-90deg)',
          background: 'linear-gradient(90deg, #CBD5E1, #94A3B8)',
        }}
      >
        <span className="w-1 h-4 rounded-full bg-slate-800" />
        <span className="w-1 h-4 rounded-full bg-slate-800" />
      </div>

      {/* Right Chassis Thickness + HDMI / SD Ports */}
      <div
        className="pointer-events-none absolute top-1 bottom-4 sm:bottom-6 -right-[5px] w-[10px] flex flex-col items-center justify-center gap-3 border-y border-slate-400"
        style={{
          transform: 'rotateY(90deg)',
          background: 'linear-gradient(90deg, #94A3B8, #CBD5E1)',
        }}
      >
        <span className="w-1 h-5 rounded-sm bg-slate-800" />
      </div>
    </div>
  );
};

const About = () => {
  const macStageRef = useRef(null);
  const screenScrollRef = useRef(null);
  const isMacInView = useInView(macStageRef, { once: true, amount: 0.16 });
  const hasStartedOpenRef = useRef(false);
  const isUserInteractingRef = useRef(false);
  const idTriggeredRef = useRef(false);
  const activeTabRef = useRef('mac-story');
  const activeOpenControlsRef = useRef([]);

  const [hasScrolledScreen, setHasScrolledScreen] = useState(false);
  const [activeTab, setActiveTab] = useState('mac-story');
  const [idCardReady, setIdCardReady] = useState(false);
  const orbitDragRef = useRef({
    active: false,
    pendingScreenDrag: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    totalMoved: 0,
  });

  // Scroll-Triggered 5-Second Lid Opening Progress (0 = Closed Clamshell, 1 = Open Upright)
  const lidOpenProgress = useMotionValue(0);
  const lidRotateX = useTransform(lidOpenProgress, [0, 1], [-94, 0]);
  const macScale = useTransform(lidOpenProgress, [0, 1], [0.92, 1]);
  const screenOpacity = useTransform(lidOpenProgress, [0, 0.25, 0.75], [0, 0.45, 1]);

  // Direct GPU 360° 3D Orbit MotionValues (zero double-spring lag)
  const orbitX = useMotionValue(14);
  const orbitY = useMotionValue(-16);

  const stopIntroTweens = () => {
    activeOpenControlsRef.current.forEach((ctrl) => ctrl?.stop?.());
    activeOpenControlsRef.current = [];
  };

  const runFiveSecondOpening = () => {
    stopIntroTweens();
    isUserInteractingRef.current = false;
    idTriggeredRef.current = false;
    setIdCardReady(false);

    lidOpenProgress.set(0);
    orbitX.set(14);
    orbitY.set(-16);

    const lidCtrl = animate(lidOpenProgress, 1, {
      duration: 5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        if (latest >= 0.42 && !idTriggeredRef.current) {
          idTriggeredRef.current = true;
          setIdCardReady(true);
        }
      },
      onComplete: () => {
        if (!idTriggeredRef.current) {
          idTriggeredRef.current = true;
          setIdCardReady(true);
        }
      },
    });

    const tiltXCtrl = animate(orbitX, 0, {
      duration: 5,
      ease: [0.22, 1, 0.36, 1],
    });

    const tiltYCtrl = animate(orbitY, 0, {
      duration: 5,
      ease: [0.22, 1, 0.36, 1],
    });

    activeOpenControlsRef.current = [lidCtrl, tiltXCtrl, tiltYCtrl];
  };

  useEffect(() => {
    if (!isMacInView || hasStartedOpenRef.current) return;
    hasStartedOpenRef.current = true;
    const rafId = window.requestAnimationFrame(() => runFiveSecondOpening());
    return () => {
      window.cancelAnimationFrame(rafId);
      stopIntroTweens();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMacInView]);

  const handleStagePointerDown = (e) => {
    // Allow button/tab clicks and draggable ID card without hijacking pointer
    if (e.target.closest('button, a, input, [data-no-orbit="true"]')) {
      return;
    }
    const insideScreen = Boolean(e.target.closest('[data-mac-screen="true"]'));
    isUserInteractingRef.current = true;
    activeOpenControlsRef.current.slice(1).forEach((ctrl) => ctrl?.stop?.());
    orbitDragRef.current = {
      active: !insideScreen,
      pendingScreenDrag: insideScreen,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      totalMoved: 0,
    };
    if (!insideScreen) {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
  };

  const handleStagePointerMove = (e) => {
    const drag = orbitDragRef.current;
    if (drag.pendingScreenDrag) {
      const adx = Math.abs(e.clientX - drag.startX);
      const ady = Math.abs(e.clientY - drag.startY);
      if (adx > 8 && adx > ady * 1.2) {
        drag.pendingScreenDrag = false;
        drag.active = true;
        drag.lastX = e.clientX;
        drag.lastY = e.clientY;
        e.currentTarget.setPointerCapture?.(drag.pointerId);
      } else if (ady > 8) {
        drag.pendingScreenDrag = false;
      }
      return;
    }
    if (!drag.active) return;
    const dx = e.clientX - drag.lastX;
    const dy = e.clientY - drag.lastY;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    drag.totalMoved += Math.abs(dx) + Math.abs(dy);

    // 1:1 direct GPU rotation while dragging
    const nextY = orbitY.get() + dx * 0.56;
    const nextX = Math.max(-42, Math.min(42, orbitX.get() - dy * 0.42));
    orbitY.set(nextY);
    orbitX.set(nextX);
  };

  const handleStagePointerUp = (e) => {
    const drag = orbitDragRef.current;
    drag.pendingScreenDrag = false;
    if (!drag.active) return;
    const moved = drag.totalMoved;
    drag.active = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);

    // Spring smoothly back to resting front pose when released
    if (moved > 4) {
      const currentY = orbitY.get();
      const nearestFrontTurn = Math.round(currentY / 360) * 360;
      const rxCtrl = animate(orbitX, 0, { type: 'spring', stiffness: 170, damping: 22, mass: 0.6 });
      const ryCtrl = animate(orbitY, nearestFrontTurn, { type: 'spring', stiffness: 170, damping: 22, mass: 0.6 });
      activeOpenControlsRef.current = [activeOpenControlsRef.current[0], rxCtrl, ryCtrl];
    }
  };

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
      className="py-20 sm:py-24 relative z-10 w-full overflow-x-clip overflow-y-visible"
    >
      {/* ── ANIMATED HANGING BLACK SPIDER AT TOP-LEFT CORNER BELOW HERO ── */}
      <motion.div
        initial={{ y: -110, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{
          y: { type: 'spring', stiffness: 76, damping: 12, mass: 1.05, delay: 0.1 },
          opacity: { duration: 0.45, delay: 0.05 },
        }}
        className="pointer-events-auto absolute -top-12 sm:-top-20 left-3 sm:left-8 lg:left-14 xl:left-24 z-30 w-[56px] sm:w-[74px] md:w-[88px] lg:w-[98px] select-none"
        style={{ transformOrigin: 'top center' }}
      >
        <motion.div
          animate={{ rotate: [-3.2, 3.2, -3.2], y: [0, 8, 0] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ rotate: 8, y: 12, transition: { duration: 0.45 } }}
          style={{ transformOrigin: 'top center', willChange: 'transform' }}
        >
          <img
            src="/about-hanging-spider.png"
            alt="Hanging Spider"
            draggable={false}
            className="w-full h-auto object-contain drop-shadow-[0_10px_14px_rgba(9,11,16,0.18)]"
          />
        </motion.div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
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
          className="text-4xl sm:text-5xl md:text-6xl font-bold mt-2 mb-3 tracking-tight text-[#090B10]"
          style={{ fontFamily: "'Kalam', cursive" }}
        >
          <span className="text-gradient">About</span>
          <span> Sayantan</span>
        </h3>
        <p
          className="text-base sm:text-[19px] max-w-2xl leading-relaxed text-slate-700 font-normal"
          style={{ fontFamily: "'Kalam', cursive" }}
        >
          Interactive MacBook developer profile showcasing engineering focus, academic standing, and verifiable identity pass.
        </p>
      </motion.div>

      {/* ─────────────────────────────────────────────────────────────
          INTERACTIVE 360° 3D MACBOOK PRO WORKSPACE
         ───────────────────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto">
        {/* 3D Grab & Rotate Stage */}
        <div
          ref={macStageRef}
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerUp}
          onPointerCancel={handleStagePointerUp}
          className="relative pb-[118px] sm:pb-[175px] lg:pb-[210px] pt-4 select-none cursor-grab active:cursor-grabbing"
          style={{ perspective: '2600px' }}
        >
          <motion.div
            style={{
              scale: macScale,
              rotateX: orbitX,
              rotateY: orbitY,
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
            className="mx-auto w-[96%] sm:w-[92%] max-w-[980px] relative touch-none"
          >
            {/* MacBook Lid Assembly (10px Real 3D Slab matching exact footprint & corner styling of lower deck) */}
            <motion.div
              style={{
                rotateX: lidRotateX,
                transformOrigin: '50% 100% 0px',
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }}
              className="relative w-full"
            >
              {/* ── FRONT LID FACE (Black Glass Bezel + Crisp Interactive Screen) ── */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'translateZ(5px)',
                }}
                className="relative rounded-t-[16px] sm:rounded-t-[30px] rounded-b-[4px] sm:rounded-b-[6px] p-[2px] sm:p-[3px] bg-gradient-to-b from-[#E5E7EB] via-[#CBD5E1] to-[#94A3B8] shadow-md"
              >
                <div className="rounded-t-[14px] sm:rounded-t-[27px] rounded-b-[2px] sm:rounded-b-[4px] bg-[#0B0C10] px-2 sm:px-6 pt-3.5 sm:pt-7 pb-2 sm:pb-3.5 relative">
                  {/* Camera Dot */}
                  <div className="absolute top-1.5 sm:top-2.5 left-1/2 -translate-x-1/2 flex items-center gap-2 pointer-events-none">
                    <span className="w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 rounded-full bg-[#181A20] border border-slate-700 flex items-center justify-center">
                      <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 rounded-full bg-emerald-400/90" />
                    </span>
                  </div>

                  {/* ── CRISP HIGH-CONTRAST LIGHT MACBOOK DISPLAY ── */}
                  <motion.div
                    style={{ opacity: screenOpacity }}
                    className="relative rounded-md sm:rounded-xl overflow-hidden bg-white border border-slate-200 shadow-inner cursor-auto select-text"
                  >
                    {/* Clean macOS Browser Toolbar */}
                    <div className="relative z-30 shrink-0 flex items-center justify-between gap-2 px-2.5 sm:px-6 py-2 sm:py-3 bg-[#F8FAFC] border-b border-slate-200">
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

                    {/* Spider-Man Swinging Display Wallpaper (Medium-Soft Light Look matching Hero) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 top-[34px] sm:top-[48px] z-0 overflow-hidden bg-white"
                    >
                      <img
                        src="/mac-spidey-bg.jpg"
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center opacity-[0.48] sm:opacity-[0.52] saturate-[0.92] brightness-[1.03] contrast-[0.98] select-none"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-white/25 to-white/75" />
                      <div
                        className="hidden sm:block absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(ellipse at 28% 38%, rgba(255, 255, 255, 0.52) 0%, rgba(255, 255, 255, 0.16) 52%, transparent 80%)',
                        }}
                      />
                    </div>

                    {/* Crisp Scrollable Display Content */}
                    <div
                      ref={screenScrollRef}
                      data-mac-screen="true"
                      onScroll={(e) => {
                        const top = e.currentTarget.scrollTop;
                        if (top > 24 && !hasScrolledScreen) setHasScrolledScreen(true);
                        const nextTab = top < 220 ? 'mac-story' : top < 470 ? 'mac-academics' : 'mac-registry';
                        if (nextTab !== activeTabRef.current) {
                          activeTabRef.current = nextTab;
                          setActiveTab(nextTab);
                        }
                      }}
                      className="h-[280px] sm:h-[430px] lg:h-[510px] overflow-y-auto overscroll-contain touch-pan-y pointer-events-auto macbook-scroll bg-transparent px-3.5 sm:px-8 lg:px-10 py-4 sm:py-8 space-y-6 sm:space-y-8 text-slate-900 relative z-10"
                    >
                  {/* ── SECTION 1: Executive Overview + Story/Mission/Values + Hanging ID Card ── */}
                  <div
                    id="mac-story"
                    className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start pb-6 sm:pb-8 border-b border-slate-200"
                  >
                    {/* Left Column (7 Cols) */}
                    <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                      <div>
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-0.5 sm:py-1 rounded-full text-xs font-bold bg-red-50 text-[#DC2626] border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] mb-2 sm:mb-3"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          <FiCode className="w-3.5 h-3.5" />
                          FULL-STACK &amp; APPLIED AI ENGINEER
                        </span>
                        <h4
                          className="text-xl sm:text-3xl font-bold tracking-tight text-[#090B10] leading-[1.2]"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          Building scalable web platforms, diagnostic AI systems, and reliable cloud products from Haldia.
                        </h4>
                        <p
                          className="mt-2 sm:mt-3 text-sm sm:text-[16px] leading-relaxed text-[#090B10] font-normal"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          Computer Science Engineering undergraduate at{' '}
                          <strong className="font-bold text-[#1D4ED8]">Haldia Institute of Technology (2023–2027)</strong>{' '}
                          focused on clean full-stack architecture, Groq &amp; Gemini LLM pipelines, and production-ready MERN applications.
                        </p>
                      </div>

                      {/* Clean 3-Card Story / Mission / Craft Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3.5">
                        <div className="p-4 rounded-2xl bg-white border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] space-y-1.5 border-t-[4px] border-t-[#1D4ED8]">
                          <h5
                            className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1D4ED8]"
                            style={{ fontFamily: "'Kalam', cursive" }}
                          >
                            Background
                          </h5>
                          <p
                            className="text-[13.5px] sm:text-sm leading-relaxed text-slate-700"
                            style={{ fontFamily: "'Kalam', cursive" }}
                          >
                            Hands-on internships at <strong className="text-[#090B10]">AI For Everyone</strong> &amp;{' '}
                            <strong className="text-[#090B10]">C-DAC Kolkata</strong>.
                          </p>
                        </div>

                        <div className="p-4 rounded-2xl bg-white border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] space-y-1.5 border-t-[4px] border-t-[#DC2626]">
                          <h5
                            className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#DC2626]"
                            style={{ fontFamily: "'Kalam', cursive" }}
                          >
                            Engineering
                          </h5>
                          <p
                            className="text-[13.5px] sm:text-sm leading-relaxed text-slate-700"
                            style={{ fontFamily: "'Kalam', cursive" }}
                          >
                            End-to-end delivery with React, Node.js, PostgreSQL RLS, MongoDB &amp; Vision OCR.
                          </p>
                        </div>

                        <div className="p-4 rounded-2xl bg-white border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] space-y-1.5 border-t-[4px] border-t-[#090B10]">
                          <h5
                            className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#090B10]"
                            style={{ fontFamily: "'Kalam', cursive" }}
                          >
                            Craft
                          </h5>
                          <p
                            className="text-[13.5px] sm:text-sm leading-relaxed text-slate-700"
                            style={{ fontFamily: "'Kalam', cursive" }}
                          >
                            Fast APIs, multi-tenant data safety, and intuitive responsive interfaces.
                          </p>
                        </div>
                      </div>

                      {/* crisp Key Fact Strip */}
                      <div className="p-3.5 rounded-xl bg-white border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                        <span className="flex items-center gap-1.5 text-[#090B10] font-bold">
                          <FiMapPin className="text-[#DC2626]" /> Haldia, West Bengal · India
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-[#1D4ED8] border border-[#090B10]/50 font-bold">
                          Graduation: June 2027
                        </span>
                      </div>
                    </div>

                    {/* Right Column: Open-Canvas Hanging ID Badge (No Outer Box, No Clipping) */}
                    <div
                      id="mac-id-card"
                      className="lg:col-span-5 -mt-4 sm:-mt-8 px-2 sm:px-3 pb-2 flex flex-col items-center justify-start overflow-visible"
                    >
                      <HangingIdCard readyToDrop={idCardReady} />
                    </div>
                  </div>

                  {/* ── SECTION 2: Crisp Bento Grid — Academics, Core Stack & Milestones ── */}
                  <div id="mac-academics" className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* CGPA Card */}
                    <div className="p-5 sm:p-6 rounded-2xl bg-white border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] flex flex-col justify-between">
                      <div className="space-y-2">
                        <div
                          className="flex items-center gap-2 text-[#DC2626] font-bold text-sm uppercase tracking-wider"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          <FiShield className="w-4 h-4" />
                          <span>Academics</span>
                        </div>
                        <p
                          className="text-sm font-semibold text-slate-700"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          B.Tech CSE Cumulative GPA
                        </p>
                        <div className="py-2 flex items-baseline gap-2">
                          <span
                            className="text-5xl font-bold tracking-tight text-[#1D4ED8]"
                            style={{ fontFamily: "'Kalam', cursive" }}
                          >
                            7.28
                          </span>
                          <span className="text-base font-mono text-slate-500 font-bold">
                            / 10
                          </span>
                        </div>
                      </div>
                      <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-mono text-[#090B10] font-bold">
                        <span>Class XII: 64.80%</span>
                        <span>Class X: 92.60%</span>
                      </div>
                    </div>

                    {/* Core Stack Card */}
                    <div className="p-5 sm:p-6 rounded-2xl bg-white border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] flex flex-col justify-between">
                      <div className="space-y-3">
                        <div
                          className="flex items-center gap-2 text-[#1D4ED8] font-bold text-sm uppercase tracking-wider"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          <FiActivity className="w-4 h-4" />
                          <span>Core Tech Stack</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {specialties.map((s) => (
                            <span
                              key={s.name}
                              className={`px-2.5 py-1 rounded-lg border text-xs font-bold ${s.color}`}
                              style={{ fontFamily: "'Kalam', cursive" }}
                            >
                              {s.name}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p
                        className="text-sm text-slate-700 font-medium pt-3 mt-3 border-t border-slate-200"
                        style={{ fontFamily: "'Kalam', cursive" }}
                      >
                        Production engineering with MERN &amp; LLM orchestration.
                      </p>
                    </div>

                    {/* Milestones Card */}
                    <div className="p-5 sm:p-6 rounded-2xl bg-white border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] flex flex-col justify-between">
                      <div className="space-y-3">
                        <div
                          className="flex items-center gap-2 text-[#090B10] font-bold text-sm uppercase tracking-wider"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          <FiAward className="w-4 h-4 text-[#DC2626]" />
                          <span>Key Milestones</span>
                        </div>
                        <div className="space-y-3">
                          {[
                            { label: 'Internships', value: '02', sub: 'AI For Everyone & C-DAC', color: 'text-[#1D4ED8]' },
                            { label: 'Credentials', value: '02', sub: 'AI Builder L2 & Java Cluster', color: 'text-[#DC2626]' },
                            { label: 'Live Builds', value: '07+', sub: 'LabIntel · INDICA · ApnaBite', color: 'text-[#090B10]' },
                          ].map((m) => (
                            <div
                              key={m.label}
                              className="flex items-center justify-between border-b border-slate-100 pb-2 last:border-0 last:pb-0"
                            >
                              <div>
                                <p className="text-sm font-bold text-[#090B10]" style={{ fontFamily: "'Kalam', cursive" }}>{m.label}</p>
                                <p className="text-xs text-slate-600" style={{ fontFamily: "'Kalam', cursive" }}>{m.sub}</p>
                              </div>
                              <p className={`text-xl font-bold ${m.color}`} style={{ fontFamily: "'Kalam', cursive" }}>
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
                    <div className="md:col-span-7 p-5 sm:p-6 rounded-2xl bg-white border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] flex flex-col justify-between">
                      <div className="space-y-4">
                        <div
                          className="flex items-center gap-2 text-[#090B10] font-bold text-sm uppercase tracking-wider"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          <FiUser className="w-4 h-4 text-[#1D4ED8]" />
                          <span>Personal Details</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm" style={{ fontFamily: "'Kalam', cursive" }}>
                          <div className="space-y-2">
                            <p className="text-slate-700">
                              DOB: <strong className="text-[#090B10] font-bold">15 Apr 2005</strong>
                            </p>
                            <p className="text-slate-700">
                              Languages: <strong className="text-[#090B10] font-bold">Hindi, English, Bengali</strong>
                            </p>
                            <p className="text-slate-700">
                              Gender: <strong className="text-[#090B10] font-bold">Male · Single</strong>
                            </p>
                          </div>

                          <div className="space-y-2.5 text-sm">
                            <div>
                              <span className="text-xs uppercase tracking-wider text-[#DC2626] font-bold block mb-0.5">
                                Campus Address
                              </span>
                              <p className="text-slate-700 font-medium leading-relaxed">
                                Haldia, West Bengal – 721657
                              </p>
                            </div>
                            <div>
                              <span className="text-xs uppercase tracking-wider text-[#1D4ED8] font-bold block mb-0.5">
                                Permanent Address
                              </span>
                              <p className="text-slate-700 font-medium leading-relaxed">
                                Dingal, Debra, Paschim Medinipur – 721160
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs font-mono text-[#090B10] font-semibold pt-3 mt-4 border-t border-slate-200">
                        +91 9002761536 / +91 9474405133 · sayantanmaji2005@gmail.com
                      </p>
                    </div>

                    {/* Hobbies & Interests */}
                    <div className="md:col-span-5 p-5 sm:p-6 rounded-2xl bg-white border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] flex flex-col justify-between space-y-3">
                      <div className="space-y-3">
                        <div
                          className="flex items-center gap-2 text-[#090B10] font-bold text-sm uppercase tracking-wider"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          <FiBookOpen className="w-4 h-4 text-[#DC2626]" />
                          <span>Hobbies &amp; Interests</span>
                        </div>

                        <div className="flex items-center gap-3 p-3.5 rounded-xl border border-[#090B10]/20 bg-blue-50/50">
                          <div className="p-2 rounded-lg bg-[#1D4ED8] text-white">
                            <FiCpu className="w-4 h-4" />
                          </div>
                          <div>
                            <h5 className="text-sm font-bold text-[#090B10]" style={{ fontFamily: "'Kalam', cursive" }}>Football</h5>
                            <p className="text-xs sm:text-[13px] text-slate-700" style={{ fontFamily: "'Kalam', cursive" }}>
                              Team coordination, focus &amp; strategy.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 p-3.5 rounded-xl border border-[#090B10]/20 bg-red-50/50">
                          <div className="p-2 rounded-lg bg-[#DC2626] text-white">
                            <FiPenTool className="w-4 h-4" />
                          </div>
                          <div>
                            <h5 className="text-sm font-bold text-[#090B10]" style={{ fontFamily: "'Kalam', cursive" }}>Painting &amp; Sketching</h5>
                            <p className="text-xs sm:text-[13px] text-slate-700" style={{ fontFamily: "'Kalam', cursive" }}>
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
              </div>

              {/* ── BACK LID ALUMINUM SHELL WITH APPLE EMBLEM & STUDENT LAPTOP STICKERS ── */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg) translateZ(5px)',
                  background: 'linear-gradient(145deg, #F1F5F9 0%, #CBD5E1 48%, #94A3B8 100%)',
                }}
                className="pointer-events-none absolute inset-0 rounded-t-[16px] sm:rounded-t-[30px] rounded-b-[4px] sm:rounded-b-[6px] border border-slate-400/80 shadow-md flex flex-col items-center justify-center overflow-hidden"
              >
                {/* Brushed aluminum sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-45"
                  style={{
                    background: 'linear-gradient(115deg, transparent 25%, rgba(255,255,255,0.65) 48%, transparent 72%)',
                  }}
                />

                {/* Top-Left Lid Sticker: Crouching Spider-Man */}
                <img
                  src="/sticker-spidey-crouch.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-[10%] left-[8%] w-[20%] max-w-[175px] h-auto -rotate-[9deg] drop-shadow-[0_6px_10px_rgba(15,23,42,0.28)] z-10"
                />

                {/* Top-Right Lid Sticker: Music Headphones Spider-Man */}
                <img
                  src="/sticker-spidey-music.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-[11%] right-[9%] w-[17%] max-w-[150px] h-auto rotate-[10deg] drop-shadow-[0_6px_10px_rgba(15,23,42,0.28)] z-10"
                />

                {/* Bottom-Left Lid Sticker: MARVEL Vinyl Tag */}
                <img
                  src="/sticker-marvel.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute bottom-[13%] left-[10%] w-[19%] max-w-[170px] h-auto -rotate-[6deg] drop-shadow-[0_5px_9px_rgba(15,23,42,0.26)] z-10"
                />

                {/* Bottom-Right Lid Sticker: Classic Spider Emblem */}
                <img
                  src="/sticker-spidey-emblem.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute bottom-[11%] right-[12%] w-[11.5%] max-w-[100px] h-auto rotate-[8deg] drop-shadow-[0_5px_9px_rgba(15,23,42,0.26)] z-10"
                />

                {/* Classic Mirror-Dark Apple Mark */}
                <svg className="w-12 h-14 sm:w-20 sm:h-24 text-slate-800/80 drop-shadow-sm relative z-10" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                </svg>
                <span className="mt-4 text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-slate-700/60 relative z-10">
                  Release to settle · Sayantan Edition
                </span>
              </div>

              {/* ── 3D ALUMINUM LID SIDE & TOP THICKNESS EDGES (10px slab matching deck edges) ── */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 sm:top-6 bottom-1 -left-[5px] w-[10px] bg-gradient-to-r from-slate-300 to-slate-400 border-y border-slate-400"
                style={{ transform: 'rotateY(-90deg)' }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 sm:top-6 bottom-1 -right-[5px] w-[10px] bg-gradient-to-r from-slate-400 to-slate-300 border-y border-slate-400"
                style={{ transform: 'rotateY(90deg)' }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-3 right-3 sm:left-6 sm:right-6 -top-[5px] h-[10px] bg-gradient-to-b from-slate-200 to-slate-400 border-x border-slate-400"
                style={{ transform: 'rotateX(90deg)' }}
              />
            </motion.div>

            {/* ── UNIFIED ANODIZED HINGE BARREL (Bridges Upper Lid & Lower Base Seamlessly) ── */}
            <div
              aria-hidden="true"
              className="absolute top-full left-1/2 -translate-x-1/2 -mt-[5px] w-[78%] h-[10px] rounded-full bg-gradient-to-b from-slate-600 via-slate-900 to-slate-700 shadow-md pointer-events-none"
              style={{ transform: 'translateX(-50%) translateZ(0px)' }}
            />

            {/* ── LOWER 3D ALUMINUM KEYBOARD DECK BASE (Exact Same Size & Corners as Upper Lid!) ── */}
            <div className="absolute top-full left-0 right-0 h-full" style={{ transformStyle: 'preserve-3d' }}>
              <MacBookKeyboardDeck />
            </div>

            {/* Ground Desk Shadow below 3D MacBook */}
            <div
              aria-hidden="true"
              className="absolute top-full left-1/2 -translate-x-1/2 mt-[96px] sm:mt-[150px] lg:mt-[182px] w-[88%] h-8 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(15,23,42,0.20) 0%, transparent 72%)',
              }}
            />
          </motion.div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default About;
