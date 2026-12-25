import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

const LETTERS = [
  { ch: 'S', blue: true, step: 0 },
  { ch: 'a', blue: true, step: 1 },
  { ch: 'y', blue: true, step: 2 },
  { ch: 'a', blue: true, step: 3 },
  { ch: 'n', blue: true, step: 4 },
  { ch: 't', blue: true, step: 5 },
  { ch: 'a', blue: true, step: 6 },
  { ch: 'n', blue: true, step: 7 },
  { ch: ' ', blue: false, step: 8 },
  { ch: 'M', blue: false, step: 8 },
  { ch: 'a', blue: false, step: 9 },
  { ch: 'j', blue: false, step: 10 },
  { ch: 'i', blue: false, step: 11 },
];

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

const BRAND_DURATION_MS = 3200;
const LETTER_DELAY_STEP = 0.12;

const LoadingScreen = ({ onPrepareMain, onStartSplit, onComplete }) => {
  const [stage, setStage] = useState('brand'); // 'brand' | 'train' | 'split'
  const callbacksRef = useRef({ onPrepareMain, onStartSplit, onComplete });
  const doneRef = useRef(false);

  const containerRef = useRef(null);
  const marqueeRef = useRef(null);
  const imgRefs = useRef([]);
  const tlRef = useRef(null);

  useEffect(() => {
    callbacksRef.current = { onPrepareMain, onStartSplit, onComplete };
  }, [onPrepareMain, onStartSplit, onComplete]);

  // Preload train images during Stage 1 so Stage 2 renders instantaneously
  useEffect(() => {
    TRAIN_IMAGES.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });

    const stageTimer = setTimeout(() => {
      callbacksRef.current.onPrepareMain?.();
      setStage('train');
    }, BRAND_DURATION_MS);

    return () => clearTimeout(stageTimer);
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

    document.fonts.ready.then(() => {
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

      gsap.set(marqueeContent, {
        x: textCenterStart,
        xPercent: -50,
        yPercent: -50,
        opacity: 0,
      });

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

      const FADE_DELAY = 0.15;
      const SLIDE_START = 0.45;
      const SLIDE_DUR = 4.45;
      const SLIDE_EASE = 'power3.inOut';
      const ZOOM_DUR = 1.9;
      const ZOOM_START = SLIDE_START + SLIDE_DUR - ZOOM_DUR;
      const SLIDE_END = SLIDE_START + SLIDE_DUR;

      // Phase 1: Fade in PORTFOLIO marquee text
      tl.to(
        marqueeContent,
        {
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
        },
        FADE_DELAY
      );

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
          duration: 0.75,
          ease: 'power2.out',
        },
        ZOOM_START + 0.35
      );

      // Phase 4: Switch to diagonal corner-cut stage & signal main interface forward zoom
      tl.call(
        () => {
          callbacksRef.current.onStartSplit?.();
          setStage('split');
        },
        null,
        SLIDE_END + 0.04
      );
    });

    return () => {
      cancelled = true;
      tlRef.current?.kill();
    };
  }, [stage]);

  // Complete loader after diagonal halves finish parting cleanly corner-to-corner
  useEffect(() => {
    if (stage !== 'split') return;
    const endTimer = setTimeout(() => {
      if (!doneRef.current) {
        doneRef.current = true;
        callbacksRef.current.onComplete?.();
      }
    }, 850);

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
            src="/marvel.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            className="h-full w-full object-cover opacity-[0.48] sm:opacity-[0.52] saturate-[0.95] brightness-[1.02]"
          />
          <div className="absolute inset-0 bg-white/30" />
        </div>
      )}
      {stage === 'brand' && (
        /* ── STAGE 1: Pure White Background + Unclipped Large Deep-Black Calligraphic Sayantan Maji ── */
        <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-full px-6 sm:px-12">
          <h1
            aria-label="Sayantan Maji"
            className="text-[58px] sm:text-8xl md:text-[114px] lg:text-[134px] font-bold tracking-normal leading-[1.15] flex flex-wrap items-baseline justify-center overflow-visible px-4 sm:px-8 py-3"
            style={{
              fontFamily: "'Great Vibes', 'Pinyon Script', cursive",
              color: '#050505',
              WebkitTextStroke: '0.6px #050505',
              textShadow: '0 2px 14px rgba(0, 0, 0, 0.06)',
            }}
          >
            {LETTERS.map((item, idx) => {
              if (item.ch === ' ') {
                return <span key={`sp-${idx}`} className="inline-block w-[0.28em]" aria-hidden="true" />;
              }

              const delay = 0.15 + item.step * LETTER_DELAY_STEP;

              return (
                <motion.span
                  key={`${item.ch}-${idx}`}
                  initial={{ y: 24, opacity: 0, scale: 0.88, filter: 'blur(6px)' }}
                  animate={{ y: 0, opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.55,
                    delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block text-[#050505] overflow-visible"
                  style={{ willChange: 'transform, opacity, filter' }}
                >
                  {item.ch}
                </motion.span>
              );
            })}
          </h1>

          <div className="mt-8 w-36 sm:w-48 h-[3px] rounded-full bg-slate-200 overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-[#050505]"
            />
          </div>
        </div>
      )}

      {stage === 'train' && (
        /* ── STAGE 2: Train Flow Preloader ── */
        <>
          <div className="train-marquee-wrapper">
            <div ref={marqueeRef} className="train-marquee-content">
              <span className="train-marquee-text">PORTFOLIO</span>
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
