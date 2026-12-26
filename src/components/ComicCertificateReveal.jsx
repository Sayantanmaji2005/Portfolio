import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiAward,
  FiCheckCircle,
  FiDownload,
  FiRotateCcw,
  FiX,
  FiZoomIn,
  FiZoomOut,
} from 'react-icons/fi';

/**
 * Inline 2D Spider-Man Comic Certificate Reveal (Zero modal popup).
 * Unfolds smoothly in-page with silk web-line wipe, origami comic panel drop,
 * shine sweep, and bouncy VERIFIED stamp.
 */
const ComicCertificateReveal = ({ certificate, onClose }) => {
  const [zoom, setZoom] = useState(1);

  if (!certificate?.url) return null;

  const isPdf = certificate.url.toLowerCase().endsWith('.pdf');
  const safeName = `${(certificate.title || 'Sayantan_Certificate').replace(/\s+/g, '_')}`;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0, y: -10 }}
      animate={{ opacity: 1, height: 'auto', y: 0 }}
      exit={{ opacity: 0, height: 0, y: -8 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden w-full"
    >
      <div className="pt-5 pb-2">
        {/* Stage 1: Dual Spider-Man Silk Web-Line Wipe */}
        <div className="relative h-[4px] w-full mb-3 flex items-center gap-1 overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="h-full flex-1 bg-[#DC2626] origin-left rounded-full"
          />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.18, type: 'spring', stiffness: 320, damping: 18 }}
            className="w-2.5 h-2.5 rounded-full bg-[#090B10] shrink-0"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="h-full flex-1 bg-[#1D4ED8] origin-right rounded-full"
          />
        </div>

        {/* Stage 2: 2D Comic Panel Unfold */}
        <motion.div
          initial={{ opacity: 0, scaleY: 0.78, rotate: -1.4 }}
          animate={{ opacity: 1, scaleY: 1, rotate: 0 }}
          exit={{ opacity: 0, scaleY: 0.85, rotate: 1 }}
          transition={{ duration: 0.48, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'top center', willChange: 'transform, opacity' }}
          className="relative rounded-2xl bg-white border-2 border-[#090B10] shadow-[5px_5px_0px_#090B10] overflow-hidden"
        >
          {/* Compact Inline Comic Header & Zoom Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-3 border-b-[1.5px] border-[#090B10]/15 bg-[#F8FAFC]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-[#DC2626] border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] flex items-center justify-center text-white text-sm shrink-0">
                <FiAward />
              </div>
              <div className="min-w-0 text-left">
                <h5
                  className="text-sm sm:text-base font-bold text-[#090B10] leading-tight truncate"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {certificate.title}
                </h5>
                <p
                  className="text-[11px] sm:text-xs font-bold text-[#1D4ED8] truncate"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {certificate.issuer}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {!isPdf && (
                <div className="hidden xs:inline-flex items-center gap-0.5 p-0.5 rounded-full bg-white border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10]">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))}
                    disabled={zoom <= 1}
                    title="Zoom out"
                    className="p-1 rounded-full text-[#090B10] hover:bg-blue-50 hover:text-[#1D4ED8] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <FiZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span
                    className="px-1.5 text-[11px] font-bold text-[#090B10] min-w-[38px] text-center"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(2.25, +(z + 0.25).toFixed(2)))}
                    disabled={zoom >= 2.25}
                    title="Zoom in"
                    className="p-1 rounded-full text-[#090B10] hover:bg-red-50 hover:text-[#DC2626] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <FiZoomIn className="w-3.5 h-3.5" />
                  </button>
                  {zoom > 1 && (
                    <button
                      type="button"
                      onClick={() => setZoom(1)}
                      title="Reset zoom"
                      className="p-1 rounded-full text-[#DC2626] hover:bg-red-50 cursor-pointer"
                    >
                      <FiRotateCcw className="w-3 h-3" />
                    </button>
                  )}
                </div>
              )}

              <a
                href={certificate.url}
                download={safeName}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#1D4ED8] hover:bg-[#1e40af] text-white text-xs font-bold border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] transition-colors"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                <FiDownload className="w-3 h-3" />
                <span className="hidden sm:inline">Save</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                aria-label="Hide certificate"
                className="w-7 h-7 rounded-full bg-white hover:bg-red-50 text-[#090B10] hover:text-[#DC2626] border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiX className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Inline 2D Animated Certificate Stage */}
          <div className="relative p-3 sm:p-5 bg-white overflow-auto max-h-[540px]">
            {/* Comic Halftone Texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage: 'radial-gradient(rgba(29, 78, 216, 0.12) 1.1px, transparent 1.1px)',
                backgroundSize: '18px 18px',
              }}
            />

            {/* Stamping 2D Comic Verified Seal */}
            <motion.div
              initial={{ scale: 2.1, opacity: 0, rotate: -22 }}
              animate={{ scale: 1, opacity: 1, rotate: -6 }}
              transition={{ delay: 0.34, type: 'spring', stiffness: 260, damping: 16 }}
              className="pointer-events-none absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFFFFF]/95 border-2 border-[#090B10] shadow-[2px_2px_0px_#DC2626] text-[11px] font-bold text-[#DC2626]"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              <FiCheckCircle className="w-3.5 h-3.5" />
              <span>VERIFIED</span>
            </motion.div>

            {/* Certificate Image / Document Frame + 2D Curtain Wipe */}
            <motion.div
              initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.3 }}
              animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
              transition={{ duration: 0.56, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mx-auto w-full max-w-[680px] rounded-xl overflow-auto max-h-[460px] border-[1.5px] border-[#090B10] shadow-[4px_4px_0px_#1D4ED8] bg-white"
            >
              {isPdf ? (
                <iframe
                  src={certificate.url}
                  title={certificate.title}
                  className="w-full h-[420px] bg-white"
                />
              ) : (
                <div
                  className="relative overflow-hidden mx-auto transition-all duration-200"
                  style={{ width: `${Math.round(zoom * 100)}%` }}
                >
                  <img
                    src={certificate.url}
                    alt={certificate.title}
                    className="block w-full h-auto object-contain select-none"
                    draggable={false}
                  />

                  {/* One-Shot 2D Diagonal Comic Foil Shine Sweep */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ x: '-120%' }}
                    animate={{ x: '220%' }}
                    transition={{ duration: 0.85, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, rgba(255,255,255,0.48), transparent)',
                    }}
                  />
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ComicCertificateReveal;
