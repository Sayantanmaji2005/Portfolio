import { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { playHoverSound, playClickSound } from '../utils/soundFx';
import MagneticButton from './MagneticButton';
import { FiArrowRight, FiDownload, FiMail } from 'react-icons/fi';

const ARCH_LETTERS = [
  { ch: 'S', x: 82, y: 158, size: 138, rot: -5 },
  { ch: 'A', x: 162, y: 146, size: 122, rot: -3.5 },
  { ch: 'Y', x: 240, y: 137, size: 116, rot: -2 },
  { ch: 'A', x: 320, y: 132, size: 114, rot: -0.5 },
  { ch: 'N', x: 400, y: 132, size: 114, rot: 0.5 },
  { ch: 'T', x: 480, y: 137, size: 116, rot: 2 },
  { ch: 'A', x: 558, y: 146, size: 122, rot: 3.5 },
  { ch: 'N', x: 638, y: 158, size: 138, rot: 5 },
];

const EXTRUDE_STEPS = [
  { dx: -9, dy: 13 },
  { dx: -7.5, dy: 11 },
  { dx: -6, dy: 9 },
  { dx: -4.5, dy: 7 },
  { dx: -3, dy: 5 },
  { dx: -1.5, dy: 2.5 },
];

const SpiderManNameBackdrop = ({ gradId = 'spideyWhiteGrad' }) => (
  <svg
    viewBox="0 0 720 215"
    aria-hidden="true"
    className="pointer-events-none select-none w-[114%] -left-[7%] max-w-none h-auto absolute top-[14%] sm:top-[15%] z-0 drop-shadow-[0_12px_20px_rgba(15,23,42,0.12)]"
  >
    <defs>
      <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="68%" stopColor="#F8FAFC" />
        <stop offset="100%" stopColor="#E2E8F0" />
      </linearGradient>
    </defs>

    {/* Layer 1: Deep Black 3D Extruded Comic Drop Block */}
    {EXTRUDE_STEPS.map((off, sIdx) => (
      <g key={sIdx} transform={`translate(${off.dx}, ${off.dy})`}>
        {ARCH_LETTERS.map((l, idx) => (
          <g key={idx} transform={`translate(${l.x}, ${l.y}) rotate(${l.rot}) scale(0.84, 1)`}>
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fontSize={l.size}
              fontWeight="900"
              style={{
                fontFamily: "'Archivo', 'Impact', 'Arial Black', sans-serif",
                fontStretch: 'condensed',
              }}
              fill="#090B10"
              stroke="#090B10"
              strokeWidth="13"
              strokeLinejoin="round"
            >
              {l.ch}
            </text>
          </g>
        ))}
      </g>
    ))}

    {/* Layer 2: Bold Crimson Red Comic Outline */}
    <g>
      {ARCH_LETTERS.map((l, idx) => (
        <g key={idx} transform={`translate(${l.x}, ${l.y}) rotate(${l.rot}) scale(0.84, 1)`}>
          <text
            x={0}
            y={0}
            textAnchor="middle"
            fontSize={l.size}
            fontWeight="900"
            style={{
              fontFamily: "'Archivo', 'Impact', 'Arial Black', sans-serif",
              fontStretch: 'condensed',
            }}
            fill="#DC2626"
            stroke="#DC2626"
            strokeWidth="11"
            strokeLinejoin="round"
          >
            {l.ch}
          </text>
        </g>
      ))}
    </g>

    {/* Layer 3: Crisp Bright White Face */}
    <g>
      {ARCH_LETTERS.map((l, idx) => (
        <g key={idx} transform={`translate(${l.x}, ${l.y}) rotate(${l.rot}) scale(0.84, 1)`}>
          <text
            x={0}
            y={0}
            textAnchor="middle"
            fontSize={l.size}
            fontWeight="900"
            style={{
              fontFamily: "'Archivo', 'Impact', 'Arial Black', sans-serif",
              fontStretch: 'condensed',
            }}
            fill={`url(#${gradId})`}
          >
            {l.ch}
          </text>
        </g>
      ))}
    </g>
  </svg>
);

const Hero = () => {
  const scannerStageRef = useRef(null);
  const hangRef = useRef(null);
  const touchScannerRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    moved: false,
    wasOpen: false,
  });
  const [hasScanned, setHasScanned] = useState(false);

  // Slow pendulum physics for Hanging Spider-Man (reacts gently when cursor comes near)
  const hangSwing = useMotionValue(0);
  const hangY = useMotionValue(0);
  const smoothHangRotate = useSpring(hangSwing, { stiffness: 26, damping: 4.5, mass: 2.0 });
  const smoothHangY = useSpring(hangY, { stiffness: 45, damping: 10, mass: 1.2 });

  const handleHeroPointerMove = (e) => {
    if (e.pointerType === 'touch') return;
    const el = hangRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.58;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    const radius = 260;

    if (dist < radius) {
      const proximity = Math.max(0, 1 - dist / radius);
      const normX = Math.max(-1, Math.min(1, dx / 130));
      // Slow pendulum push away/across from cursor approach + slight web dip
      hangSwing.set(-normX * 11 * (0.45 + proximity * 0.55));
      hangY.set(proximity * 3);
    } else if (hangSwing.get() !== 0) {
      hangSwing.set(0);
      hangY.set(0);
    }
  };

  const handleHeroPointerLeave = () => {
    hangSwing.set(0);
    hangY.set(0);
  };

  // 120 FPS MotionValues for X-Ray Identity Scanner Reveal (zero React rerenders on move)
  const scanX = useMotionValue(180);
  const scanY = useMotionValue(200);
  const scanR = useMotionValue(0);

  const smoothX = useSpring(scanX, { stiffness: 420, damping: 32, mass: 0.2 });
  const smoothY = useSpring(scanY, { stiffness: 420, damping: 32, mass: 0.2 });
  const smoothR = useSpring(scanR, { stiffness: 260, damping: 24, mass: 0.35 });

  const scannerClip = useMotionTemplate`circle(${smoothR}px at ${smoothX}px ${smoothY}px)`;
  const inverseSpiderMask = useTransform(
    [smoothR, smoothX, smoothY],
    ([r, x, y]) =>
      r < 1
        ? 'none'
        : `radial-gradient(circle ${r}px at ${x}px ${y}px, transparent 99%, black 100%)`
  );
  const reticleSize = 232;
  const reticleX = useTransform(smoothX, (v) => v - reticleSize / 2);
  const reticleY = useTransform(smoothY, (v) => v - reticleSize / 2);
  const reticleScale = useTransform(smoothR, (r) => r / (reticleSize / 2));
  const reticleOpacity = useTransform(smoothR, [0, 12], [0, 1]);

  const setScannerAtClientPoint = (clientX, clientY) => {
    const el = scannerStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const radius = window.innerWidth < 640 ? 84 : 116;
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
    scanX.set(x);
    scanY.set(y);
    scanR.set(radius);
    if (!hasScanned) setHasScanned(true);
  };

  const handleScannerPointerDown = (e) => {
    if (e.pointerType === 'touch') {
      touchScannerRef.current = {
        active: true,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
        wasOpen: scanR.get() > 10,
      };
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    setScannerAtClientPoint(e.clientX, e.clientY);
  };

  const handleScannerPointerMove = (e) => {
    if (e.pointerType === 'touch') {
      const state = touchScannerRef.current;
      if (!state.active) return;
      if (!state.moved && Math.hypot(e.clientX - state.startX, e.clientY - state.startY) > 6) {
        state.moved = true;
      }
      setScannerAtClientPoint(e.clientX, e.clientY);
      return;
    }
    setScannerAtClientPoint(e.clientX, e.clientY);
  };

  const handleScannerPointerUp = (e) => {
    if (e.pointerType !== 'touch') return;
    const state = touchScannerRef.current;
    if (!state.active) return;
    state.active = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    if (!state.moved && state.wasOpen) {
      scanR.set(0);
    }
  };

  const handleScannerPointerCancel = (e) => {
    if (e.pointerType === 'touch') {
      touchScannerRef.current.active = false;
      return;
    }
    scanR.set(0);
  };

  const handleScannerPointerLeave = (e) => {
    if (e.pointerType === 'touch') return;
    scanR.set(0);
  };

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="min-h-[100svh] relative flex items-end lg:items-center justify-center pt-20 sm:pt-24 pb-0 overflow-hidden z-10 overflow-x-hidden bg-white text-slate-900 border-b border-slate-200/80"
      style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}
    >
      {/* ── CLEAN WHITE STUDIO + SOFT MEDIUM-LIGHT SPIDER-MAN ROOFTOP BACKDROP ── */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-white">
        {/* Medium-Soft Rooftop Artwork Layer (Clearly visible without overpowering text) */}
        <img
          src="/hero-rooftop-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.04] opacity-[0.52] sm:opacity-[0.56] saturate-[0.92] brightness-[1.03] contrast-[0.98] select-none"
        />

        {/* Light Misty Veil & Smooth Bottom Fade so foreground cutouts & text stay crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/15 to-white/80"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 74% 52%, rgba(255, 255, 255, 0.5) 0%, rgba(255, 255, 255, 0.16) 45%, transparent 72%)',
          }}
        />

        {/* Subtle micro-dot editorial grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
        {/* Subtle 2D Comic Corner Spider-Web SVG Accent (Top Right) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 320"
          className="hidden sm:block absolute top-14 -right-6 w-64 md:w-80 h-64 md:h-80 opacity-[0.12] text-slate-900"
          fill="none"
        >
          <path d="M320 0 L110 310 M320 0 L40 240 M320 0 L0 150 M320 0 L210 320 M320 0 L0 60" stroke="currentColor" strokeWidth="1.4" />
          <path d="M250 0 Q255 60 215 95 Q175 75 150 40" stroke="#1D4ED8" strokeWidth="1.4" />
          <path d="M180 0 Q190 110 130 165 Q75 135 45 75" stroke="#DC2626" strokeWidth="1.4" />
          <path d="M105 0 Q120 170 35 240" stroke="currentColor" strokeWidth="1.3" />
        </svg>

        {/* Soft Red & Blue 2D Dual Studio Glow behind Left & Right Columns */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[4%] lg:left-[8%] w-[480px] h-[480px] rounded-full opacity-80"
          style={{
            background:
              'radial-gradient(circle, rgba(220, 38, 38, 0.09) 0%, rgba(29, 78, 216, 0.07) 48%, transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute top-[16%] right-[5%] w-[540px] h-[540px] rounded-full opacity-80"
          style={{
            background:
              'radial-gradient(circle, rgba(29, 78, 216, 0.07) 0%, rgba(220, 38, 38, 0.04) 48%, transparent 72%)',
          }}
        />
      </div>

      {/* ── HANGING SPIDER-MAN PENDULUM (Tucked cleanly at top-right corner web) ── */}
      <motion.div
        ref={hangRef}
        initial={{ y: -220, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          y: { type: 'spring', stiffness: 82, damping: 13, mass: 1.1, delay: 0.3 },
          opacity: { duration: 0.4, delay: 0.25 },
        }}
        onClick={() => hangSwing.set(hangSwing.get() >= 0 ? -12 : 12)}
        title="Spider-Man — Move cursor nearby to swing"
        className="hidden sm:block absolute -top-8 md:-top-10 lg:-top-12 right-4 md:right-8 lg:right-12 xl:right-16 z-20 w-[96px] md:w-[114px] lg:w-[128px] xl:w-[140px] select-none cursor-grab active:cursor-grabbing"
        style={{ transformOrigin: 'top center' }}
      >
        <motion.div
          style={{
            rotate: smoothHangRotate,
            y: smoothHangY,
            transformOrigin: 'top center',
            willChange: 'transform',
          }}
        >
          {/* Slow gentle idle breeze sway */}
          <motion.div
            animate={{ rotate: [-1.6, 1.6, -1.6] }}
            transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'top center' }}
            className="flex flex-col items-center"
          >
            <img
              src="/hero-hanging-spidey.png"
              alt="Hanging Spider-Man"
              draggable={false}
              className="w-full h-auto object-contain drop-shadow-[0_14px_22px_rgba(9,11,16,0.22)] pointer-events-none"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ── DESKTOP TOP-LEFT CORNER BRAND BADGE (Mobile uses in-flow badge below navbar so zero overlap) ── */}
      <div className="hidden lg:block pointer-events-none select-none absolute lg:top-2.5 left-4 xl:left-6 z-20 w-[clamp(135px,13vw,205px)]">
        <img
          src="/spidey-x-sayantan-logo.png"
          alt="Marvel Studios Spider-Man x Sayantan"
          draggable={false}
          className="w-full h-auto object-contain drop-shadow-[0_6px_14px_rgba(9,11,16,0.18)]"
        />
      </div>

      {/* Main Split Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end z-10 min-h-[calc(100svh-5.5rem)]">

        {/* ── LEFT COLUMN: Interactive Spider-Man -> Glass Lens Reveal of Sayantan ── */}
        <div className="lg:col-span-6 order-2 lg:order-1 flex items-end justify-center lg:justify-start pt-0">
          <motion.div
            ref={scannerStageRef}
            onPointerEnter={handleScannerPointerMove}
            onPointerMove={handleScannerPointerMove}
            onPointerDown={handleScannerPointerDown}
            onPointerUp={handleScannerPointerUp}
            onPointerCancel={handleScannerPointerCancel}
            onPointerLeave={handleScannerPointerLeave}
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'bottom center', willChange: 'transform, opacity' }}
            className="relative w-[345px] sm:w-[460px] lg:w-[520px] xl:w-[580px] max-h-[82svh] aspect-[680/930] select-none sm:cursor-none touch-none"
          >
            {/* Subtle bottom hint pill (fades away once user moves cursor or drags onto Spider-Man) */}
            {!hasScanned && (
              <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[10.5px] font-medium text-slate-700 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />
                <span>Move cursor or drag to reveal</span>
              </div>
            )}

            {/* Base Spider-Man Comic Wordmark Backdrop behind Spider-Man */}
            <SpiderManNameBackdrop gradId="spideyNameBase" />

            {/* Base Layer: Spider-Man on clean open canvas (masked cleanly inside glass circle) */}
            <motion.img
              src="/spiderman-hero-v4.png"
              alt="Spider-Man — Move cursor to reveal Sayantan Maji"
              draggable={false}
              style={{
                maskImage: inverseSpiderMask,
                WebkitMaskImage: inverseSpiderMask,
              }}
              className="relative z-[5] w-full h-full object-contain object-bottom drop-shadow-[0_18px_32px_rgba(15,23,42,0.16)] pointer-events-none"
            />

            {/* Reveal Layer: Exact 1:1 Size Sayantan Cutout visible ONLY inside Glass Circle */}
            <motion.div
              aria-hidden="true"
              style={{
                clipPath: scannerClip,
                WebkitClipPath: scannerClip,
                willChange: 'clip-path',
              }}
              className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
            >
              <img
                src="/sayantan-hero-v4.png"
                alt="Sayantan Maji revealed inside glass lens"
                draggable={false}
                className="relative z-10 w-full h-full object-contain object-bottom drop-shadow-[0_18px_32px_rgba(15,23,42,0.16)]"
              />
            </motion.div>

            {/* Clean Crystal Glass Lens Circle following Cursor */}
            <motion.div
              aria-hidden="true"
              style={{
                width: reticleSize,
                height: reticleSize,
                x: reticleX,
                y: reticleY,
                scale: reticleScale,
                opacity: reticleOpacity,
                willChange: 'transform, opacity',
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.08) 38%, rgba(255,255,255,0) 62%, rgba(255,255,255,0.22) 100%)',
                boxShadow:
                  '0 16px 38px rgba(15, 23, 42, 0.18), inset 0 2px 6px rgba(255, 255, 255, 0.9), inset 0 -3px 8px rgba(15, 23, 42, 0.08)',
              }}
              className="pointer-events-none absolute top-0 left-0 z-20 rounded-full border-[1.5px] border-white/95 ring-1 ring-slate-300/75"
            />
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN: 2D Spider-Man Black / Blue / Red Theme + Semi-Handwritten Typography ── */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center items-start space-y-4 sm:space-y-5 text-left z-20 self-center pb-8 lg:pb-16 pt-2 lg:pt-0 text-black">

          {/* Mobile / Tablet In-Flow Brand Badge (Sits cleanly below navbar without colliding with avatar) */}
          <div className="lg:hidden pointer-events-none select-none w-[155px] sm:w-[180px] mb-1">
            <img
              src="/spidey-x-sayantan-logo.png"
              alt="Marvel Studios Spider-Man x Sayantan"
              draggable={false}
              className="w-full h-auto object-contain drop-shadow-[0_6px_14px_rgba(9,11,16,0.16)]"
            />
          </div>

          {/* Avatar & Available badge (Crisp Black + Red + Blue 2D Theme) */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <div
              className="relative group cursor-pointer"
              onClick={() => scrollTo('about')}
              title="Click to view full profile"
            >
              <div className="w-13 h-13 rounded-full border-2 border-black bg-white p-[1.5px] shadow-[2px_2px_0px_#DC2626] group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/sayantan-avatar.jpg"
                  alt="Sayantan Maji"
                  className="w-12 h-12 object-cover object-[50%_14%] bg-white rounded-full"
                />
              </div>
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#DC2626] border-2 border-black rounded-full" />
            </div>

            <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border-2 border-black shadow-[3px_3px_0px_#1D4ED8]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#DC2626]" />
              </span>
              <span
                className="text-sm sm:text-base font-bold tracking-wide text-black leading-none"
                style={{ fontFamily: "'Kalam', 'Plus Jakarta Sans', cursive" }}
              >
                Available for Opportunities
              </span>
            </div>
          </motion.div>

          {/* Semi-Handwritten Bold Headline (Black + Crimson Red + Cobalt Blue) */}
          <div className="space-y-1.5">
            <motion.h1
              className="leading-[1.06] text-black"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                className="block text-2xl sm:text-3xl font-bold text-[#1D4ED8] mb-1"
                style={{ fontFamily: "'Kalam', 'Plus Jakarta Sans', cursive" }}
              >
                Hi, I&apos;m
              </span>
              <span
                className="inline-block text-5xl sm:text-6xl md:text-[68px] font-bold tracking-tight overflow-visible pr-3 py-0.5"
                style={{
                  fontFamily: "'Kalam', 'Plus Jakarta Sans', cursive",
                  textShadow: '2px 2px 0px rgba(29, 78, 216, 0.16)',
                }}
              >
                <span className="text-[#090B10]">Sayantan </span>
                <span className="text-[#DC2626]">Maji</span>
              </span>
            </motion.h1>

            {/* Clean Slightly-Handwritten Role Line */}
            <motion.div
              className="text-xl sm:text-2xl md:text-[26px] font-bold text-black max-w-xl leading-tight min-h-[2.25rem] flex items-center"
              style={{ fontFamily: "'Kalam', 'Plus Jakarta Sans', cursive" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <TypeAnimation
                sequence={[
                  'Full-Stack Software Engineer',
                  1700,
                  'Applied AI Systems Builder',
                  1700,
                  'Open Source Contributor',
                  1700,
                ]}
                wrapper="span"
                speed={52}
                repeat={Infinity}
                className="font-bold text-[#1D4ED8]"
              />
            </motion.div>
          </div>

          {/* Larger Crisp Semi-Handwritten Paragraphs with Black, Blue & Red 2D Ink Accents */}
          <motion.div
            className="space-y-3.5 max-w-xl text-lg sm:text-[19.5px] md:text-[20.5px] leading-[1.62] text-[#090B10] font-normal"
            style={{ fontFamily: "'Kalam', cursive" }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <p>
              Hello, I&apos;m <strong className="font-bold text-[#090B10]">Sayantan Maji</strong>, a Computer Science &amp; Engineering student at{' '}
              <strong className="font-bold text-[#1D4ED8]">Haldia Institute of Technology</strong>, specializing in scalable full-stack architecture and applied generative AI systems.
            </p>
            <p>
              My engineering core revolves around designing resilient backend services and high-performance, component-driven interfaces using modern stacks like{' '}
              <span className="font-bold text-[#DC2626] underline decoration-[#090B10]/80 decoration-2 underline-offset-4">React</span>,{' '}
              <span className="font-bold text-[#1D4ED8] underline decoration-[#090B10]/80 decoration-2 underline-offset-4">Node.js</span>,{' '}
              <span className="font-bold text-[#DC2626] underline decoration-[#090B10]/80 decoration-2 underline-offset-4">Express</span>, and distributed database systems.
            </p>
          </motion.div>

          {/* 2D Spider-Man Palette CTA Buttons with Black 2px Outlines & Black Outline Icons */}
          <motion.div
            className="flex flex-wrap gap-3.5 pt-2"
            style={{ fontFamily: "'Kalam', 'Plus Jakarta Sans', cursive" }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            <MagneticButton>
              <button
                type="button"
                onMouseEnter={playHoverSound}
                onClick={() => {
                  playClickSound();
                  scrollTo('projects');
                }}
                className="flex items-center gap-2 text-base sm:text-lg px-6 py-2.5 rounded-full font-bold transition-all duration-200 cursor-pointer hover:-translate-y-0.5 bg-[#1D4ED8] hover:bg-[#DC2626] text-white border-2 border-black shadow-[3px_3px_0px_#090B10]"
              >
                <span>View Projects</span>
                <FiArrowRight className="w-4 h-4 text-white" strokeWidth={2.4} />
              </button>
            </MagneticButton>

            <MagneticButton>
              <a
                onMouseEnter={playHoverSound}
                onClick={playClickSound}
                href="/Sayantan_Maji_Resume.pdf"
                download="Sayantan_Maji_Resume.pdf"
                className="flex items-center gap-2 text-base sm:text-lg px-5 py-2.5 rounded-full font-bold transition-all duration-200 cursor-pointer hover:-translate-y-0.5 bg-white hover:bg-red-50 text-black border-2 border-black shadow-[3px_3px_0px_#DC2626]"
              >
                <FiDownload className="w-4 h-4 text-black" strokeWidth={2.3} />
                <span>Resume</span>
              </a>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onMouseEnter={playHoverSound}
                onClick={() => {
                  playClickSound();
                  scrollTo('contact');
                }}
                className="flex items-center gap-2 text-base sm:text-lg px-5 py-2.5 rounded-full font-bold transition-all duration-200 cursor-pointer hover:-translate-y-0.5 bg-white hover:bg-blue-50 text-black border-2 border-black shadow-[3px_3px_0px_#1D4ED8]"
              >
                <FiMail className="w-4 h-4 text-black" strokeWidth={2.3} />
                <span>Contact Me</span>
              </button>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Subtle 2D Red-Blue Scroll Hint */}
      <motion.div
        className="hidden lg:flex absolute bottom-6 right-8 flex-col items-center gap-1.5 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
      >
        <span className="text-[10px] font-mono tracking-widest uppercase text-black font-bold">Scroll</span>
        <motion.div
          className="w-[2px] h-8 bg-gradient-to-b from-[#DC2626] via-[#1D4ED8] to-transparent"
          animate={{ scaleY: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;


