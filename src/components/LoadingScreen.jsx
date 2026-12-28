import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

const SAYANTAN_CHARS = ['S', 'A', 'Y', 'A', 'N', 'T', 'A', 'N'];
const MAJI_CHARS = ['M', 'A', 'J', 'I'];
const PORTFOLIO_CHARS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O'];

const AvengersWriteChar = ({
  ch,
  enterDelay,
  exitDelay,
  isExiting,
  strokeColor,
}) => (
  <span
    className="relative inline-block overflow-visible"
    style={{ perspective: '900px', transformStyle: 'preserve-3d' }}
  >
    {/* Keeps exact kerning/spacing layout locked from t=0 */}
    <span aria-hidden="true" className="opacity-0 select-none">
      {ch}
    </span>

    {/* 1. Avengers Blueprint Wireframe Contour (clean synced trace) */}
    <motion.span
      aria-hidden="true"
      initial={{
        clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
        opacity: 0,
        y: 10,
        scale: 1.06,
        rotateY: -18,
      }}
      animate={
        isExiting
          ? {
              clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
              opacity: 0,
              y: -8,
              scale: 0.95,
              rotateY: 16,
            }
          : {
              clipPath: 'polygon(0% 0%, 135% 0%, 100% 100%, 0% 100%)',
              opacity: [0, 0.9, 0],
              y: 0,
              scale: 1,
              rotateY: 0,
            }
      }
      transition={
        isExiting
          ? { duration: 0.34, delay: exitDelay, ease: [0.65, 0, 0.35, 1] }
          : { duration: 0.42, delay: enterDelay, ease: [0.22, 1, 0.36, 1] }
      }
      className="pointer-events-none absolute inset-0 inline-block"
      style={{
        color: 'transparent',
        WebkitTextStroke: `1.5px ${strokeColor}`,
        willChange: 'clip-path, transform, opacity',
      }}
    >
      {ch}
    </motion.span>

    {/* 2. Solid Metallic Ink Fill Sweep (aligned identically on transform baseline, zero ghost offset) */}
    <motion.span
      initial={{
        clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
        scale: 1.06,
        y: 10,
        rotateY: -18,
        opacity: 0,
      }}
      animate={
        isExiting
          ? {
              clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
              scale: 0.95,
              y: -8,
              rotateY: 16,
              opacity: 0,
            }
          : {
              clipPath: 'polygon(0% 0%, 135% 0%, 100% 100%, 0% 100%)',
              scale: 1,
              y: 0,
              rotateY: 0,
              opacity: 1,
            }
      }
      transition={{
        ...(isExiting
          ? { duration: 0.34, delay: exitDelay, ease: [0.65, 0, 0.35, 1] }
          : { duration: 0.42, delay: enterDelay, ease: [0.22, 1, 0.36, 1] }),
        clipPath: isExiting
          ? { duration: 0.32, delay: exitDelay, ease: [0.65, 0, 0.35, 1] }
          : { duration: 0.4, delay: enterDelay + 0.08, ease: [0.16, 1, 0.3, 1] },
      }}
      className="absolute inset-0 inline-block"
      style={{ willChange: 'clip-path, transform, opacity' }}
    >
      {ch}
    </motion.span>
  </span>
);

const HERO_LOGO_SRC = '/spidey-x-sayantan-logo.png';

const HeroShowcaseSurface = () => (
  <div
    className="relative w-full h-full overflow-hidden flex items-center justify-center"
    style={{
      background: 'linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 48%, #BFDBFE 100%)',
    }}
  >
    {/* Subtle 2D Cobalt Comic Halftone Dots */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-65"
      style={{
        backgroundImage: 'radial-gradient(rgba(29, 78, 216, 0.14) 1.4px, transparent 1.4px)',
        backgroundSize: '22px 22px',
      }}
    />

    {/* Top-Right & Bottom-Left Corner 2D Spider-Webs */}
    <svg
      aria-hidden="true"
      viewBox="0 0 280 280"
      className="pointer-events-none absolute top-0 -right-4 w-36 sm:w-64 h-36 sm:h-64 opacity-[0.16] text-[#090B10]"
      fill="none"
    >
      <path d="M280 0 L80 260 M280 0 L30 185 M280 0 L5 100 M280 0 L175 275" stroke="currentColor" strokeWidth="1.5" />
      <path d="M222 0 Q224 50 190 80 Q152 64 132 32" stroke="#1D4ED8" strokeWidth="1.5" />
      <path d="M156 0 Q164 98 108 148 Q62 122 38 68" stroke="#DC2626" strokeWidth="1.5" />
    </svg>
    <svg
      aria-hidden="true"
      viewBox="0 0 280 280"
      className="pointer-events-none absolute -bottom-4 -left-4 w-36 sm:w-64 h-36 sm:h-64 opacity-[0.15] text-[#090B10]"
      fill="none"
    >
      <path d="M0 280 L200 15 M0 280 L245 90 M0 280 L270 180 M0 280 L105 5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M0 212 Q54 210 82 175 Q70 138 34 120" stroke="#DC2626" strokeWidth="1.5" />
      <path d="M0 144 Q90 142 135 94 Q114 48 64 22" stroke="#1D4ED8" strokeWidth="1.5" />
    </svg>

    {/* Centered Large SPIDER-MAN x SAYANTAN Brand Graphic */}
    <img
      src={HERO_LOGO_SRC}
      alt="Marvel Studios Spider-Man x Sayantan"
      draggable={false}
      className="relative z-10 w-[86%] sm:w-[78%] max-w-[820px] h-auto object-contain drop-shadow-[0_18px_36px_rgba(9,11,16,0.22)] select-none"
    />
  </div>
);

const TRAIN_IMAGES = [
  {
    src: '/loader-box-1.jpg',
    alt: 'Spider-Man Headphones',
    pos: 'object-cover object-top',
  },
  {
    src: '/loader-box-2.jpg',
    alt: 'Spider-Man NYC Skyline',
    pos: 'object-cover object-center',
  },
  {
    src: '/loader-box-3.png',
    alt: 'Spider-Man Times Square',
    pos: 'object-cover object-top',
  },
  {
    src: '/loader-box-4.jpg',
    alt: 'Spider-Man Web Swing',
    pos: 'object-cover object-center',
  },
  {
    src: '/loader-box-5.jpg',
    alt: 'Marvel Studios Logo',
    containBg: '#7C0C00',
  },
  {
    src: '/loader-box-6.jpg',
    alt: 'Avengers Emblem',
    containBg: '#FFFFFF',
  },
  {
    src: HERO_LOGO_SRC,
    alt: 'Spider-Man x Sayantan Showcase',
    isHero: true,
  },
  {
    src: '/loader-box-1.jpg',
    alt: 'Trailing Spider-Man 1',
    pos: 'object-cover object-top',
  },
  {
    src: '/loader-box-2.jpg',
    alt: 'Trailing Spider-Man 2',
    pos: 'object-cover object-center',
  },
  {
    src: '/loader-box-4.jpg',
    alt: 'Trailing Spider-Man 3',
    pos: 'object-cover object-center',
  },
];

const BRAND_EXIT_AT_MS = 3550;
const BRAND_DURATION_MS = 4800;
const BG_VIDEO_TARGET_SPAN_S = 12.2;

const syncBgVideoSpeed = (vid) => {
  if (!vid) return;
  const dur = Number.isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 9;
  vid.playbackRate = Math.min(1, Math.max(0.5, dur / BG_VIDEO_TARGET_SPAN_S));
};

const LoadingScreen = ({ onPrepareMain, onStartSplit, onComplete }) => {
  const [stage, setStage] = useState('brand'); // 'brand' | 'train' | 'split'
  const [brandExiting, setBrandExiting] = useState(false);
  const callbacksRef = useRef({ onPrepareMain, onStartSplit, onComplete });
  const doneRef = useRef(false);

  const containerRef = useRef(null);
  const marqueeRef = useRef(null);
  const portfolioCharRefs = useRef([]);
  const imgRefs = useRef([]);
  const tlRef = useRef(null);
  const bgVideoRef = useRef(null);

  useEffect(() => {
    callbacksRef.current = { onPrepareMain, onStartSplit, onComplete };
  }, [onPrepareMain, onStartSplit, onComplete]);

  // Preload train images and sync background video speed to 13s total sequence
  useEffect(() => {
    const vid = bgVideoRef.current;
    if (vid) {
      syncBgVideoSpeed(vid);
      vid.play?.()?.catch(() => {});
    }

    TRAIN_IMAGES.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });

    const exitTimer = setTimeout(() => {
      setBrandExiting(true);
    }, BRAND_EXIT_AT_MS);

    const stageTimer = setTimeout(() => {
      callbacksRef.current.onPrepareMain?.();
      setStage('train');
    }, BRAND_DURATION_MS);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(stageTimer);
    };
  }, []);

  // Run GSAP Train Flow Preloader in Stage 2
  useEffect(() => {
    if (stage !== 'train') return;

    const finishImmediately = () => {
      if (!doneRef.current) {
        doneRef.current = true;
        callbacksRef.current.onPrepareMain?.();
        callbacksRef.current.onStartSplit?.();
        callbacksRef.current.onComplete?.();
      }
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      finishImmediately();
      return;
    }

    let cancelled = false;
    let fontFallbackTimer;

    const fontsReadyPromise = Promise.race([
      document.fonts?.ready || Promise.resolve(),
      new Promise((resolve) => {
        fontFallbackTimer = setTimeout(resolve, 250);
      }),
    ]);

    fontsReadyPromise.then(() => {
      clearTimeout(fontFallbackTimer);
      if (cancelled) return;

      const container = containerRef.current;
      const marqueeContent = marqueeRef.current;
      const images = imgRefs.current.filter(Boolean);

      if (!container || !marqueeContent || images.length === 0) {
        finishImmediately();
        return;
      }

      const heroIndex = TRAIN_IMAGES.findIndex((item) => item.isHero);
      const safeHeroIndex = heroIndex >= 0 ? heroIndex : images.length - 1;
      const heroImage = images[safeHeroIndex];
      const otherImages = images.filter((_, idx) => idx !== safeHeroIndex);

      const isMobile = window.innerWidth <= 768;
      const cardSize = isMobile ? 200 : 300;
      const gap = isMobile ? 30 : 60;
      const edgePadding = isMobile ? 15 : 40;

      const vpW = document.documentElement.clientWidth;
      const vpH = document.documentElement.clientHeight;
      const textWidth = marqueeContent.getBoundingClientRect().width || (isMobile ? 150 : 350);

      const startX = vpW / 2 - textWidth - edgePadding;
      const textCenterStart = startX + textWidth / 2;
      const heroCenterOffset = textWidth + gap + safeHeroIndex * (cardSize + gap) + cardSize / 2;
      const totalTravel = startX + heroCenterOffset;

      const portfolioChars = portfolioCharRefs.current.filter(Boolean);

      gsap.set(marqueeContent, {
        x: textCenterStart,
        xPercent: -50,
        yPercent: -50,
        opacity: 1,
      });

      if (portfolioChars.length > 0) {
        gsap.set(portfolioChars, {
          opacity: 0,
          y: 16,
          scale: 1.08,
          clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
        });
      }

      images.forEach((img, index) => {
        const offset = textWidth + gap + index * (cardSize + gap) + cardSize / 2;
        gsap.set(img, {
          x: startX + offset,
          xPercent: -50,
          yPercent: -50,
          scale: 1,
          rotation: 0,
          skewX: 0,
          opacity: 1,
          width: cardSize,
          height: cardSize,
          top: '50%',
          left: '50%',
          borderRadius: '0px',
        });
      });

      if (tlRef.current) {
        tlRef.current.kill();
      }

      const tl = gsap.timeline();
      tlRef.current = tl;

      const FADE_DELAY = 0.2;
      const SLIDE_START = 0.9;
      const SLIDE_DUR = 6.35;
      const SLIDE_EASE = 'power3.inOut';
      const ZOOM_DUR = 2.45;
      const ZOOM_START = SLIDE_START + SLIDE_DUR - ZOOM_DUR;
      const SLIDE_END = SLIDE_START + SLIDE_DUR;

      // Phase 1: Write PORTFOLIO letters one-by-one (P-O-R-T-F-O-L-I-O) at relaxed 13s pacing
      if (portfolioChars.length > 0) {
        tl.to(
          portfolioChars,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            clipPath: 'polygon(0% 0%, 135% 0%, 100% 100%, 0% 100%)',
            duration: 0.42,
            stagger: 0.11,
            ease: 'power3.out',
          },
          0.08
        );
      } else {
        tl.to(
          marqueeContent,
          {
            opacity: 1,
            duration: 0.85,
            ease: 'power2.out',
          },
          FADE_DELAY
        );
      }

      // Phase 2: Lockstep horizontal train slide
      tl.to(
        marqueeContent,
        {
          x: textCenterStart - totalTravel,
          duration: SLIDE_DUR,
          ease: SLIDE_EASE,
        },
        SLIDE_START
      );

      images.forEach((img, index) => {
        const offset = textWidth + gap + index * (cardSize + gap) + cardSize / 2;
        const endX = startX + offset - totalTravel;
        tl.to(
          img,
          {
            x: endX,
            duration: SLIDE_DUR,
            ease: SLIDE_EASE,
          },
          SLIDE_START
        );
      });

      // Phase 3: Center Hero image expands to full viewport
      tl.to(
        heroImage,
        {
          width: vpW,
          height: vpH,
          duration: ZOOM_DUR,
          ease: 'power2.inOut',
        },
        ZOOM_START
      );

      tl.to(
        [marqueeContent, ...otherImages].filter(Boolean),
        {
          opacity: 0,
          duration: 0.95,
          ease: 'power2.out',
        },
        ZOOM_START + 0.5
      );

      // Phase 4: Switch to diagonal corner-cut stage & signal main interface forward zoom
      tl.call(
        () => {
          callbacksRef.current.onStartSplit?.();
          setStage('split');
        },
        null,
        SLIDE_END + 0.05
      );
    });

    return () => {
      cancelled = true;
      clearTimeout(fontFallbackTimer);
      tlRef.current?.kill();
    };
  }, [stage]);

  // Complete loader after diagonal halves finish parting cleanly corner-to-corner (~13.0s total)
  useEffect(() => {
    if (stage !== 'split') return;
    const endTimer = setTimeout(() => {
      if (!doneRef.current) {
        doneRef.current = true;
        callbacksRef.current.onComplete?.();
      }
    }, 900);

    return () => clearTimeout(endTimer);
  }, [stage]);

  return (
    <div
      ref={containerRef}
      className="train-preloader-container select-none"
      style={{
        backgroundColor:
          stage === 'brand'
            ? '#FFFFFF'
            : stage === 'split'
              ? 'transparent'
              : 'var(--preloader-bg)',
        pointerEvents: stage === 'split' ? 'none' : 'auto',
      }}
    >
      {stage !== 'split' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-white"
        >
          <video
            ref={bgVideoRef}
            src="/marvel.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedMetadata={(e) => syncBgVideoSpeed(e.currentTarget)}
            className="h-full w-full object-cover opacity-[0.48] sm:opacity-[0.52] saturate-[0.95] brightness-[1.02]"
          />
          <div className="absolute inset-0 bg-white/30" />
        </div>
      )}
      {stage === 'brand' && (
        /* ── STAGE 1: Avengers-Style Cinematic Lockup with Slanted Wireframe Writing & Sheen ── */
        <motion.div
          initial={{ scale: 0.975 }}
          animate={brandExiting ? { scale: 0.96, opacity: 0.9 } : { scale: 1.02, opacity: 1 }}
          transition={
            brandExiting
              ? { duration: 0.95, ease: [0.65, 0, 0.35, 1] }
              : { duration: 3.4, ease: [0.22, 1, 0.36, 1] }
          }
          className="relative z-10 flex flex-col items-center justify-center text-center max-w-full px-3 sm:px-8"
          style={{ willChange: 'transform, opacity' }}
        >
          <h1
            aria-label="Sayantan Maji"
            className="relative flex items-stretch justify-center gap-2 sm:gap-4 md:gap-5 select-none overflow-hidden py-1"
          >
            {/* Left Marvel Red Block: Slanted Shutter Reveal + Continuous Overlapping Wave Writing */}
            <motion.span
              initial={{ clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 }}
              animate={
                brandExiting
                  ? { clipPath: 'inset(0% 0% 0% 100%)', opacity: 0 }
                  : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
              }
              transition={
                brandExiting
                  ? { duration: 0.58, delay: 0.62, ease: [0.65, 0, 0.35, 1] }
                  : { duration: 0.55, delay: 0.04, ease: [0.16, 1, 0.3, 1] }
              }
              className="relative overflow-hidden flex items-center justify-center bg-[#E62429] px-3 sm:px-6 md:px-8 py-1.5 sm:py-2.5 md:py-3 shadow-[0_14px_34px_rgba(230,36,41,0.24)]"
              style={{ willChange: 'clip-path, opacity' }}
            >
              {/* Traveling Metallic Sheen Across Red Plate After Letters Finish Writing */}
              {!brandExiting && (
                <motion.span
                  aria-hidden="true"
                  initial={{ x: '-140%' }}
                  animate={{ x: '240%' }}
                  transition={{ duration: 0.9, delay: 2.25, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-y-0 w-[38%] skew-x-[-20deg]"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.42) 50%, transparent 100%)',
                    willChange: 'transform',
                  }}
                />
              )}

              <span
                className="relative z-10 flex items-center text-white text-[clamp(40px,11.2vw,60px)] sm:text-[92px] md:text-[118px] lg:text-[142px] xl:text-[160px] leading-[0.86] tracking-[-0.02em] uppercase"
                style={{ fontFamily: "'Anton', 'Impact', 'Arial Black', sans-serif" }}
              >
                {SAYANTAN_CHARS.map((ch, idx) => (
                  <AvengersWriteChar
                    key={`say-${idx}`}
                    ch={ch}
                    enterDelay={0.2 + idx * 0.135}
                    exitDelay={0.26 + (SAYANTAN_CHARS.length - 1 - idx) * 0.055}
                    isExiting={brandExiting}
                    strokeColor="rgba(255, 255, 255, 0.96)"
                  />
                ))}
              </span>
            </motion.span>

            {/* Right Clean Barred Block: MAJI between Top & Bottom Crisp Black Lines */}
            <span className="flex flex-col justify-between items-stretch">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: brandExiting ? 0 : 1 }}
                transition={
                  brandExiting
                    ? { duration: 0.48, delay: 0.28, ease: [0.65, 0, 0.35, 1] }
                    : { duration: 0.9, delay: 1.05, ease: [0.22, 1, 0.36, 1] }
                }
                className="block w-full h-[3.5px] sm:h-[6px] md:h-[7px] bg-[#050505] origin-left"
              />

              <span
                className="flex items-center justify-center text-[#050505] text-[clamp(40px,11.2vw,60px)] sm:text-[92px] md:text-[118px] lg:text-[142px] xl:text-[160px] leading-[0.82] tracking-[0.04em] uppercase my-[2px] sm:my-[4px]"
                style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
              >
                {MAJI_CHARS.map((ch, idx) => (
                  <AvengersWriteChar
                    key={`maji-${idx}`}
                    ch={ch}
                    enterDelay={1.45 + idx * 0.16}
                    exitDelay={(MAJI_CHARS.length - 1 - idx) * 0.065}
                    isExiting={brandExiting}
                    strokeColor="#DC2626"
                  />
                ))}
              </span>

              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: brandExiting ? 0 : 1 }}
                transition={
                  brandExiting
                    ? { duration: 0.48, delay: 0.28, ease: [0.65, 0, 0.35, 1] }
                    : { duration: 0.9, delay: 1.05, ease: [0.22, 1, 0.36, 1] }
                }
                className="block w-full h-[3.5px] sm:h-[6px] md:h-[7px] bg-[#050505] origin-right"
              />
            </span>
          </h1>
        </motion.div>
      )}

      {stage === 'train' && (
        /* ── STAGE 2: Train Flow Preloader ── */
        <>
          <div className="train-marquee-wrapper">
            <div ref={marqueeRef} className="train-marquee-content">
              <span className="train-marquee-text" aria-label="PORTFOLIO">
                {PORTFOLIO_CHARS.map((ch, idx) => (
                  <span
                    key={`port-${idx}`}
                    ref={(el) => {
                      portfolioCharRefs.current[idx] = el;
                    }}
                    className="inline-block"
                    style={{ willChange: 'clip-path, transform, opacity' }}
                  >
                    {ch}
                  </span>
                ))}
              </span>
            </div>
          </div>

          <div className="train-images-wrapper">
            <div className="train-images-container">
              {TRAIN_IMAGES.map((item, idx) =>
                item.isHero ? (
                  <div
                    key={idx}
                    ref={(el) => (imgRefs.current[idx] = el)}
                    data-hero="true"
                    className={`train-img train-img-${idx} train-img-final overflow-hidden`}
                  >
                    <HeroShowcaseSurface />
                  </div>
                ) : item.containBg ? (
                  <div
                    key={idx}
                    ref={(el) => (imgRefs.current[idx] = el)}
                    style={{ backgroundColor: item.containBg }}
                    className={`train-img train-img-${idx} overflow-hidden flex items-center justify-center p-3 border-2 border-[#090B10]`}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <img
                    key={idx}
                    ref={(el) => (imgRefs.current[idx] = el)}
                    src={item.src}
                    alt={item.alt}
                    className={`train-img train-img-${idx} ${item.pos || 'object-cover'} border-2 border-[#090B10]`}
                  />
                )
              )}
            </div>
          </div>
        </>
      )}

      {stage === 'split' && (
        /* ── STAGE 3: Diagonal Corner-to-Corner Slice Peel Revealing Main Interface ── */
        <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden">
          {/* Top-Left Diagonal Triangle Half */}
          <motion.div
            initial={{ x: '0%', y: '0%' }}
            animate={{ x: '-105%', y: '-105%' }}
            transition={{ duration: 0.78, delay: 0.05, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(0% 0%, 100% 0%, 0% 100%)',
              willChange: 'transform',
            }}
          >
            <HeroShowcaseSurface />
          </motion.div>

          {/* Bottom-Right Diagonal Triangle Half */}
          <motion.div
            initial={{ x: '0%', y: '0%' }}
            animate={{ x: '105%', y: '105%' }}
            transition={{ duration: 0.78, delay: 0.05, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(100% 0%, 100% 100%, 0% 100%)',
              willChange: 'transform',
            }}
          >
            <HeroShowcaseSurface />
          </motion.div>

          {/* Subtle Diagonal Corner-to-Corner Cut Seam Flash */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <motion.line
              x1="100"
              y1="0"
              x2="0"
              y2="100"
              stroke="#FFFFFF"
              strokeWidth="0.35"
              initial={{ pathLength: 0, opacity: 0.9 }}
              animate={{ pathLength: 1, opacity: [0.95, 0.95, 0] }}
              transition={{ duration: 0.36, ease: 'easeOut' }}
            />
          </svg>
        </div>
      )}
    </div>
  );
};

export default LoadingScreen;
