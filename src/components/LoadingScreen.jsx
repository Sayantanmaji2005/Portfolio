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

const HERO_IMG_SRC =
  'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop';

const TRAIN_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
    alt: 'Abstract 1',
  },
  {
    src: 'https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=1000&auto=format&fit=crop',
    alt: 'Abstract 2',
  },
  {
    src: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=1000&auto=format&fit=crop',
    alt: 'Abstract 3',
  },
  {
    src: 'https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=1000&auto=format&fit=crop',
    alt: 'Abstract 4',
  },
  {
    src: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1000&auto=format&fit=crop',
    alt: 'Abstract 5',
  },
  {
    src: HERO_IMG_SRC,
    alt: 'Hero Showcase',
    isHero: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=1000&auto=format&fit=crop',
    alt: 'Abstract 6',
  },
  {
    src: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1000&auto=format&fit=crop',
    alt: 'Abstract 7',
  },
  {
    src: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1000&auto=format&fit=crop',
    alt: 'Abstract 8',
  },
];

const BRAND_DURATION_MS = 2700;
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
      const SLIDE_START = 0.55;
      const SLIDE_DUR = 4.1;
      const SLIDE_EASE = 'power3.inOut';
      const ZOOM_DUR = 1.85;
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
        [marqueeContent, ...otherImages],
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
    }, 980);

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
              transition={{ duration: 2.35, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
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
              {TRAIN_IMAGES.map((item, idx) => (
                <img
                  key={idx}
                  ref={(el) => (imgRefs.current[idx] = el)}
                  src={item.src}
                  alt={item.alt}
                  data-hero={item.isHero ? 'true' : undefined}
                  className={`train-img train-img-${idx}${item.isHero ? ' train-img-final' : ''}`}
                />
              ))}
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
            transition={{ duration: 0.92, delay: 0.08, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(0% 0%, 100% 0%, 0% 100%)',
              willChange: 'transform',
            }}
          >
            <img
              src={HERO_IMG_SRC}
              alt=""
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Bottom-Right Diagonal Triangle Half */}
          <motion.div
            initial={{ x: '0%', y: '0%' }}
            animate={{ x: '105%', y: '105%' }}
            transition={{ duration: 0.92, delay: 0.08, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(100% 0%, 100% 100%, 0% 100%)',
              willChange: 'transform',
            }}
          >
            <img
              src={HERO_IMG_SRC}
              alt=""
              className="w-full h-full object-cover"
            />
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
