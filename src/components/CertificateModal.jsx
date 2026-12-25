import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiX,
  FiShield,
  FiCheckCircle,
  FiAward,
  FiDownload,
  FiZoomIn,
  FiZoomOut,
  FiRotateCcw,
} from 'react-icons/fi';

const CertificateModal = ({ isOpen, onClose, certificate }) => {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!isOpen) return;

    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalTouchAction = document.body.style.touchAction;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.touchAction = originalTouchAction;
    };
  }, [isOpen, onClose]);

  const handleClose = () => {
    setZoom(1);
    onClose?.();
  };

  if (!isOpen || !certificate) return null;

  const isPdf = certificate.url?.toLowerCase().endsWith('.pdf');

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6 overflow-hidden">
        {/* Soft Ink Scrim */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-[#090B10]/60 backdrop-blur-md transition-opacity cursor-pointer"
        />

        {/* Spider-Man 2D Comic Credential Viewer Shell */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-white rounded-3xl border-2 border-[#090B10] shadow-[8px_8px_0px_#090B10] flex flex-col overflow-hidden z-10"
        >
          {/* Top Document Toolbar */}
          <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b-[1.5px] border-[#090B10]/15 bg-white">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-[#DC2626] border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] flex items-center justify-center text-white text-lg shrink-0">
                <FiAward />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h4
                    className="font-bold text-base sm:text-xl text-[#090B10] tracking-tight truncate"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    {certificate.title || 'Verified Credential'}
                  </h4>
                  <span
                    className="inline-flex items-center gap-1 text-xs font-bold bg-blue-50 text-[#1D4ED8] px-2.5 py-0.5 rounded-full border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] shrink-0"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    <FiCheckCircle className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    Verified
                  </span>
                </div>
                <p
                  className="text-xs sm:text-sm font-bold text-[#DC2626] mt-0.5 truncate"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {certificate.issuer || 'Official Academic / Engineering Credential'}
                </p>
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2 shrink-0">
              {!isPdf && (
                <div className="hidden sm:inline-flex items-center gap-0.5 p-1 rounded-full bg-white border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10]">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))}
                    disabled={zoom <= 1}
                    title="Zoom out"
                    className="p-1.5 rounded-full text-[#090B10] hover:bg-blue-50 hover:text-[#1D4ED8] disabled:opacity-35 transition-all cursor-pointer disabled:cursor-not-allowed"
                  >
                    <FiZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span
                    className="px-2 text-xs font-bold text-[#090B10] min-w-[46px] text-center"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(2, +(z + 0.25).toFixed(2)))}
                    disabled={zoom >= 2}
                    title="Zoom in"
                    className="p-1.5 rounded-full text-[#090B10] hover:bg-red-50 hover:text-[#DC2626] disabled:opacity-35 transition-all cursor-pointer disabled:cursor-not-allowed"
                  >
                    <FiZoomIn className="w-3.5 h-3.5" />
                  </button>
                  {zoom > 1 && (
                    <button
                      type="button"
                      onClick={() => setZoom(1)}
                      title="Reset zoom"
                      className="p-1.5 rounded-full text-[#1D4ED8] hover:bg-blue-50 transition-all cursor-pointer"
                    >
                      <FiRotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}

              {certificate.url && (
                <a
                  href={certificate.url}
                  download={certificate.url.split('/').pop()}
                  className="px-4 py-2 rounded-full bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs sm:text-sm font-bold border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] flex items-center gap-1.5 transition-all cursor-pointer"
                  style={{ fontFamily: "'Kalam', cursive" }}
                  title="Download Certificate"
                >
                  <FiDownload className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close certificate modal"
                className="w-9 h-9 rounded-full bg-white border-[1.5px] border-[#090B10] text-[#090B10] hover:text-[#DC2626] hover:bg-red-50 shadow-[2px_2px_0px_#090B10] flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Gallery-Matted Document Stage (Crisp White Spider-Man 2D Dot Stage) */}
          <div
            className={`p-4 sm:p-8 flex items-center justify-center bg-[#F8FAFC] select-none ${
              zoom > 1 ? 'overflow-auto' : 'overflow-hidden'
            }`}
            style={{
              backgroundImage: 'radial-gradient(rgba(9, 11, 16, 0.11) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          >
            {isPdf ? (
              <div className="w-full aspect-[1.414/1] max-h-[68vh] rounded-2xl overflow-hidden border-2 border-[#090B10] shadow-[6px_6px_0px_#1D4ED8] bg-white flex items-center justify-center">
                <iframe
                  src={`${certificate.url}#toolbar=0&navpanes=0&scrollbar=0&view=Fit&zoom=page-fit`}
                  title={certificate.title}
                  scrolling="no"
                  className="w-full h-full border-0 overflow-hidden"
                  style={{ overflow: 'hidden' }}
                />
              </div>
            ) : (
              <div
                onClick={() => setZoom((z) => (z === 1 ? 1.35 : 1))}
                onContextMenu={(e) => e.preventDefault()}
                title={zoom === 1 ? 'Click to zoom' : 'Click to reset zoom'}
                className={`relative rounded-2xl bg-white p-2 sm:p-3 border-2 border-[#090B10] shadow-[6px_6px_0px_#1D4ED8] transition-transform duration-300 ease-out flex items-center justify-center ${
                  zoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: 'center center',
                }}
              >
                <div className="rounded-xl overflow-hidden border border-[#090B10]/20 bg-white">
                  <img
                    src={certificate.url}
                    alt={certificate.title}
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    className="max-h-[64vh] max-w-full w-auto h-auto object-contain select-none pointer-events-none block"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Executive Metadata Footer */}
          <div className="px-5 sm:px-6 py-3 border-t-[1.5px] border-[#090B10]/15 bg-white flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#090B10]" style={{ fontFamily: "'Kalam', cursive" }}>
            <span className="flex items-center gap-2 font-bold">
              <FiShield className="text-[#1D4ED8] w-4 h-4" />
              <span>Authenticated Record • Holder: Sayantan Maji</span>
            </span>
            <span className="text-xs sm:text-sm text-slate-600 font-semibold">
              {!isPdf ? 'Click image to zoom · ' : ''}Press Esc to close
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};

export default CertificateModal;
