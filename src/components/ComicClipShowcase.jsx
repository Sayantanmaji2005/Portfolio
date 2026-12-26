import { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { FiPause, FiPlay, FiVolume2, FiVolumeX, FiX } from 'react-icons/fi';

const ComicHalftoneCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderDots = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const gap = 28;
      for (let x = 14; x < w; x += gap) {
        for (let y = 14; y < h; y += gap) {
          const distCorner = Math.hypot(x / w, y / h);
          ctx.fillStyle =
            distCorner > 0.85
              ? 'rgba(220, 38, 38, 0.065)'
              : 'rgba(9, 11, 16, 0.05)';
          ctx.beginPath();
          ctx.arc(x, y, 1.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    renderDots();
    window.addEventListener('resize', renderDots);
    return () => window.removeEventListener('resize', renderDots);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
};

export const ComicVideoFrame = ({
  src,
  rotateDeg = 0,
  badgeLabel = '2D LIVE FOOTAGE',
  caption,
  isMuted: controlledMuted,
  onToggleMute,
}) => {
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const [internalMuted, setInternalMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [stageDims, setStageDims] = useState({ w: 0, h: 0 });

  const isMuted = controlledMuted !== undefined ? controlledMuted : internalMuted;
  const setMuted = useCallback(
    (nextVal) => {
      if (onToggleMute) {
        onToggleMute(nextVal);
      } else {
        setInternalMuted(nextVal);
      }
    },
    [onToggleMute],
  );

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;

    const updateDims = () => {
      setStageDims({ w: el.clientWidth, h: el.clientHeight });
    };
    updateDims();

    const ro = new ResizeObserver(updateDims);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.muted = isMuted;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browsers block unmuted autoplay before direct gesture in some contexts
        video.muted = true;
        setMuted(true);
        video.play().catch(() => {});
      });
    }
    // Only auto-start on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleSound = () => {
    const nextMuted = !isMuted;
    setMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted && videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    }
  };

  const isRotatedQuarter = Math.abs(rotateDeg) === 90;

  return (
    <div className="relative rounded-[28px] border-[2.5px] border-[#090B10] bg-white p-2.5 sm:p-4 shadow-[10px_10px_0px_#090B10]">
      {/* Animated 2D Comic Dashed Ink Border */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2.5 w-[calc(100%+20px)] h-[calc(100%+20px)] z-10 overflow-visible"
        viewBox="0 0 1000 580"
        preserveAspectRatio="none"
      >
        <motion.rect
          x="6"
          y="6"
          width="988"
          height="568"
          rx="32"
          fill="none"
          stroke="#090B10"
          strokeWidth="3"
          strokeDasharray="16 10"
          animate={{ strokeDashoffset: [0, -52] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      {/* 16:9 Landscape Stage */}
      <div
        ref={stageRef}
        className="relative w-full aspect-video rounded-[20px] overflow-hidden border-[2px] border-[#090B10] bg-[#090B10]"
      >
        <video
          ref={videoRef}
          src={src}
          loop
          playsInline
          autoPlay
          muted={isMuted}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          style={
            isRotatedQuarter && stageDims.w > 0 && stageDims.h > 0
              ? {
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: `${stageDims.h}px`,
                  height: `${stageDims.w}px`,
                  maxWidth: 'none',
                  maxHeight: 'none',
                  transform: `translate(-50%, -50%) rotate(${rotateDeg}deg)`,
                  objectFit: 'cover',
                }
              : {
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }
          }
        />

        {/* Top-Left Comic Footage Tag */}
        <div
          className="absolute top-3 left-3 z-20 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] text-[11px] sm:text-xs font-bold text-[#090B10]"
          style={{ fontFamily: "'Kalam', cursive" }}
        >
          <span className="w-2 h-2 rounded-full bg-[#DC2626] animate-pulse" />
          <span>{badgeLabel}</span>
        </div>

        {/* Bottom Controls Bar */}
        <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 hover:bg-white border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] text-xs font-bold text-[#090B10] cursor-pointer transition-transform hover:scale-105"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              {isPlaying ? (
                <>
                  <FiPause className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <FiPlay className="w-3.5 h-3.5 text-[#DC2626] fill-current" />
                  <span>Play</span>
                </>
              )}
            </button>
            {caption && (
              <span
                className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-[#090B10]/85 text-white text-xs font-bold border border-white/25"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {caption}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleToggleSound}
            className={`pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] text-xs font-bold cursor-pointer transition-transform hover:scale-105 ${
              isMuted
                ? 'bg-white text-[#090B10]'
                : 'bg-[#DC2626] text-white'
            }`}
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            {isMuted ? (
              <>
                <FiVolumeX className="w-3.5 h-3.5" />
                <span>Sound OFF</span>
              </>
            ) : (
              <>
                <FiVolume2 className="w-3.5 h-3.5" />
                <span>Sound ON</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export const ComicClipShowcase = ({
  isOpen,
  originRect,
  onClose,
  tagLabel,
  title,
  subtitle,
  toolbarBadge,
  toolbarActions,
  children,
}) => {
  const sheetRef = useRef(null);
  const textLineRefs = useRef([]);
  const isClosingRef = useRef(false);

  const computeClipInset = useCallback((rect) => {
    if (!rect) {
      return 'inset(45% 45% 45% 45% round 999px)';
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const top = Math.max(0, Math.round(rect.top));
    const right = Math.max(0, Math.round(vw - rect.right));
    const bottom = Math.max(0, Math.round(vh - rect.bottom));
    const left = Math.max(0, Math.round(rect.left));
    return `inset(${top}px ${right}px ${bottom}px ${left}px round 999px)`;
  }, []);

  const handleClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    const sheet = sheetRef.current;
    if (!sheet || !sheet.animate) {
      isClosingRef.current = false;
      onClose();
      return;
    }

    const endInset = computeClipInset(originRect);
    const anim = sheet.animate(
      [
        { clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 },
        { clipPath: endInset, opacity: 0.9 },
      ],
      {
        duration: 460,
        easing: 'cubic-bezier(0.77, 0, 0.175, 1)',
        fill: 'forwards',
      },
    );

    anim.onfinish = () => {
      isClosingRef.current = false;
      onClose();
    };
  }, [computeClipInset, onClose, originRect]);

  useEffect(() => {
    if (!isOpen) return undefined;
    isClosingRef.current = false;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const sheet = sheetRef.current;
    if (sheet && sheet.animate) {
      const startInset = computeClipInset(originRect);
      sheet.animate(
        [
          { clipPath: startInset, opacity: 0.95 },
          { clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 },
        ],
        {
          duration: 580,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        },
      );
    }

    textLineRefs.current.forEach((el, idx) => {
      if (!el || !el.animate) return;
      el.animate(
        [
          { transform: 'translateY(105%)', opacity: 0 },
          { transform: 'translateY(0%)', opacity: 1 },
        ],
        {
          duration: 520,
          delay: 140 + idx * 80,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'both',
        },
      );
    });

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, originRect, computeClipInset, handleClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      ref={sheetRef}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[120] bg-[#FAF9F6] text-[#090B10] overflow-y-auto overscroll-contain"
    >
      <ComicHalftoneCanvas />

      {/* Sticky Editorial Top Bar */}
      <div className="sticky top-0 z-30 border-b-[2px] border-[#090B10] bg-[#FAF9F6]/92 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#090B10] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-bold border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#1D4ED8] transition-colors cursor-pointer"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              <FiX className="w-4 h-4" />
              <span>CLOSE / 閉じる</span>
            </button>

            {toolbarBadge}
          </div>

          {toolbarActions && (
            <div className="flex items-center gap-2.5">{toolbarActions}</div>
          )}
        </div>
      </div>

      {/* Main Showcase Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 pt-8 pb-16">
        {/* Masked Stagger Editorial Header */}
        <div className="mb-8 sm:mb-10">
          {tagLabel && (
            <div className="overflow-hidden mb-2">
              <div
                ref={(el) => {
                  textLineRefs.current[0] = el;
                }}
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] text-xs font-bold tracking-wider uppercase text-[#DC2626]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {tagLabel}
              </div>
            </div>
          )}

          <div className="overflow-hidden">
            <h2
              ref={(el) => {
                textLineRefs.current[1] = el;
              }}
              className="text-3xl sm:text-5xl font-bold tracking-tight text-[#090B10] leading-tight"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              {title}
            </h2>
          </div>

          {subtitle && (
            <div className="overflow-hidden mt-2">
              <p
                ref={(el) => {
                  textLineRefs.current[2] = el;
                }}
                className="text-base sm:text-lg text-slate-700 max-w-3xl leading-relaxed"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {subtitle}
              </p>
            </div>
          )}
        </div>

        {children}
      </div>
    </div>,
    document.body,
  );
};
