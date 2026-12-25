import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiDownload, FiLayers, FiX, FiExternalLink } from 'react-icons/fi';

const mosaicColumns = [
  // Column 1 (scrolls down — colDown 14.6s)
  {
    id: 'c1',
    direction: 'down',
    offsetClass: 'pt-14 sm:pt-20',
    tiles: [
      { type: 'color', bg: '#ef5d44', label: '01 / SYSTEMS', sub: 'Full-Stack' },
      {
        type: 'photo',
        src: '/projects/labintel/labintel_lims_portal.jpg',
        title: 'LabIntel LIMS',
        tag: 'Healthcare SaaS',
        bg: '#f4f7fc',
        target: 'projects',
      },
      {
        type: 'photo',
        src: '/sayantan-avatar.jpg',
        title: 'Sayantan Maji',
        tag: 'CSE Engineer',
        bg: '#ffffff',
        cover: true,
        target: 'about',
      },
      { type: 'color', bg: '#9fd5f7', darkText: true, label: '02 / AI', sub: 'Groq · Gemini' },
      {
        type: 'photo',
        src: '/projects/apnabite/apnabite_portal.jpg',
        title: 'ApnaBite',
        tag: 'Food-Tech',
        bg: '#ffecd4',
        target: 'projects',
      },
    ],
  },
  // Column 2 (scrolls up — colUp 14.6s)
  {
    id: 'c2',
    direction: 'up',
    offsetClass: '-mt-4 sm:-mt-6',
    tiles: [
      { type: 'color', bg: '#fcdd71', darkText: true, label: '2026', sub: 'Portfolio Archive' },
      {
        type: 'photo',
        src: '/projects/labintel/labintel_ai_portal.jpg',
        title: 'LabIntel AI Co-Pilot',
        tag: 'Clinical AI',
        bg: '#ffffff',
        target: 'projects',
      },
      { type: 'color', bg: '#151515', label: 'MERN', sub: 'Node · MongoDB' },
      {
        type: 'photo',
        src: '/Ai-cirtificate.jpeg',
        title: 'Certified AI Builder (L2)',
        tag: 'AI For Everyone',
        bg: '#ffffff',
        target: 'experience',
      },
      { type: 'color', bg: '#ef5d44', label: '5 LIVE', sub: 'Production Apps' },
    ],
  },
  // Column 3 (scrolls down — colDown 14.6s)
  {
    id: 'c3',
    direction: 'down',
    offsetClass: 'pt-14 sm:pt-20',
    tiles: [
      { type: 'color', bg: '#9fd5f7', darkText: true, label: 'POSTGRES', sub: 'Supabase RLS' },
      { type: 'color', bg: '#f9f6f1', darkText: true, border: true, label: 'HIT', sub: 'Haldia · 2027' },
      {
        type: 'photo',
        src: '/projects/seedmart/seedmart_portal.jpg',
        title: 'SeedMart',
        tag: 'Agri-Tech',
        bg: '#0c0e0c',
        target: 'projects',
      },
      {
        type: 'photo',
        src: '/CDAC_Certificate.jpeg',
        title: 'CDAC MERN Certificate',
        tag: 'Full-Stack Web',
        bg: '#ffffff',
        target: 'experience',
      },
      {
        type: 'photo',
        src: '/projects/bookstore/bookstore_portal.jpg',
        title: 'Online Book Store',
        tag: 'MERN E-Commerce',
        bg: '#f8f9fd',
        target: 'projects',
      },
    ],
  },
];

const headlineLines = ['AN ARCHIVE', 'OF SYSTEMS', 'BUILT FOR', 'IMPACT'];

const VisualGallery = () => {
  const [previewTile, setPreviewTile] = useState(null);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="gallery"
      className="py-16 sm:py-20 relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8"
    >
      {/* Editorial Museum / Archive Composition Frame */}
      <div className="relative rounded-[28px] overflow-hidden bg-[#f5f4ef] dark:bg-[#0D1322] text-[#0f0f0e] dark:text-white border border-slate-300/80 dark:border-white/10 shadow-2xl">
        {/* Floating White Rounded-Bottom Header Card (ATRIUM MTL signature strip) */}
        <header className="relative z-20 mx-3 sm:mx-8 bg-white dark:bg-[#111827] rounded-b-[22px] border-x border-b border-[#0f0f0e]/10 dark:border-white/10 shadow-[0_16px_36px_-24px_rgba(15,15,14,0.30)]">
          {/* Utility Strip */}
          <div className="hidden sm:flex items-center justify-between px-6 py-2.5 border-b border-[#0f0f0e]/10 dark:border-white/10 text-[11px] font-medium text-[#62615d] dark:text-slate-400">
            <div className="flex items-center gap-6">
              <span>Archive Curated : Haldia, IN</span>
              <span className="h-3 w-[1px] bg-[#0f0f0e]/15 dark:bg-white/15" />
              <span>5 Production Builds · 2 Certifications</span>
            </div>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="hover:text-[#0f0f0e] dark:hover:text-white transition-colors cursor-pointer"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => scrollTo('experience')}
                className="hover:text-[#0f0f0e] dark:hover:text-white transition-colors cursor-pointer"
              >
                Credentials
              </button>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="hover:text-[#0f0f0e] dark:hover:text-white transition-colors cursor-pointer"
              >
                Collaborate
              </button>
            </div>
          </div>

          {/* Main Header Row */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 gap-3">
            <div>
              <div
                className="text-lg sm:text-2xl font-black tracking-tight text-[#0f0f0e] dark:text-white leading-none"
                style={{ fontFamily: 'Archivo, Syne, sans-serif' }}
              >
                SAYANTAN MTL
              </div>
              <div className="text-[8.5px] font-mono uppercase tracking-[0.16em] text-[#62615d] dark:text-slate-400 mt-1">
                AN ARCHIVE OF CODE CAST IN PRODUCTION
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="hidden md:inline-flex items-center gap-2 text-xs font-semibold text-[#0f0f0e] dark:text-slate-200 hover:opacity-75 transition-opacity cursor-pointer"
              >
                <span>Case Studies</span>
                <span className="w-6 h-6 rounded-full bg-[#0f0f0e] dark:bg-white text-white dark:text-[#0f0f0e] flex items-center justify-center">
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="px-4 sm:px-5 py-2.5 rounded-full bg-[#0f0f0e] dark:bg-blue-600 text-white text-xs font-bold hover:scale-105 transition-transform cursor-pointer flex items-center gap-1.5"
              >
                <span>Hire / Contact</span>
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </header>

        {/* Main Split Composition: Left Editorial Copy + Right 3-Column Infinite Mosaic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center px-5 sm:px-10 pt-10 pb-12 lg:py-0 lg:min-h-[640px] relative">
          {/* LEFT COLUMN: Oversized Archivo Headline + Paragraph + CTAs */}
          <div className="lg:col-span-5 space-y-6 relative z-10 lg:py-14">
            <span className="section-label">06 // Visual Build &amp; Credential Mosaic</span>

            <h3
              className="text-[42px] sm:text-[58px] xl:text-[68px] font-black uppercase leading-[0.94] tracking-[-0.045em] text-[#0f0f0e] dark:text-white"
              style={{ fontFamily: 'Archivo, Syne, sans-serif' }}
            >
              {headlineLines.map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={{ y: '110%' }}
                    whileInView={{ y: '0%' }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.1 + i * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h3>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm sm:text-base leading-relaxed text-[#474540] dark:text-slate-300 max-w-md"
            >
              Sayantan Maji archives real-world software as live interfaces and verified credentials — an{' '}
              <strong className="text-[#0f0f0e] dark:text-white font-bold">
                Engineering Retrospective
              </strong>{' '}
              spanning healthcare AI, agro-commerce, and food delivery.
            </motion.p>

            {/* Action Pills */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#0f0f0e] dark:bg-blue-600 text-white text-xs sm:text-sm font-bold shadow-lg hover:scale-105 transition-transform cursor-pointer"
              >
                <FiLayers className="w-4 h-4" />
                <span>Explore Builds</span>
              </button>

              <a
                href="/Sayantan_Maji_Resume.pdf"
                download="Sayantan_Maji_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white dark:bg-slate-800 border border-[#0f0f0e]/20 dark:border-white/15 text-[#0f0f0e] dark:text-white text-xs sm:text-sm font-bold hover:border-[#0f0f0e] dark:hover:border-white/40 transition-colors cursor-pointer"
              >
                <FiDownload className="w-4 h-4" />
                <span>Resume PDF</span>
              </a>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: 3-Column Infinite Vertical Scrolling Staggered Mosaic */}
          <div className="lg:col-span-7 relative h-[420px] sm:h-[540px] lg:h-[660px] overflow-hidden -mx-2 sm:mx-0 [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]">
            <div className="grid grid-cols-3 gap-3 sm:gap-3.5 h-full">
              {mosaicColumns.map((col) => (
                <div key={col.id} className={`relative overflow-hidden ${col.offsetClass}`}>
                  <div
                    className={`flex flex-col gap-3 sm:gap-3.5 ${
                      col.direction === 'down' ? 'mosaic-col-down' : 'mosaic-col-up'
                    }`}
                  >
                    {/* Render 5 tiles twice for seamless 50% infinite loop */}
                    {[...col.tiles, ...col.tiles].map((tile, idx) =>
                      tile.type === 'photo' ? (
                        <button
                          key={`${col.id}-${idx}`}
                          type="button"
                          onClick={() => setPreviewTile(tile)}
                          style={{ backgroundColor: tile.bg }}
                          className="group relative w-full h-[155px] sm:h-[215px] lg:h-[245px] rounded-[18px] sm:rounded-[22px] overflow-hidden border border-[#0f0f0e]/15 dark:border-white/15 shadow-sm cursor-pointer shrink-0 focus:outline-none"
                        >
                          <img
                            src={tile.src}
                            alt={tile.title}
                            loading="lazy"
                            className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-105 ${
                              tile.cover ? 'object-cover object-top' : 'object-contain p-1.5'
                            }`}
                          />
                          {/* Hover Caption Pill */}
                          <div className="absolute inset-x-2 bottom-2 px-2.5 py-1.5 rounded-xl bg-[#0f0f0e]/85 backdrop-blur-md text-white text-left opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-between gap-1">
                            <div className="min-w-0">
                              <div className="text-[10px] font-bold truncate">{tile.title}</div>
                              <div className="text-[8px] font-mono text-sky-300 truncate">{tile.tag}</div>
                            </div>
                            <FiArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                          </div>
                        </button>
                      ) : (
                        <div
                          key={`${col.id}-${idx}`}
                          style={{ backgroundColor: tile.bg }}
                          className={`relative w-full h-[155px] sm:h-[215px] lg:h-[245px] rounded-[18px] sm:rounded-[22px] p-3.5 sm:p-5 flex flex-col justify-between shrink-0 overflow-hidden ${
                            tile.border ? 'border border-[#e2dfd7]' : ''
                          } ${tile.darkText ? 'text-[#0f0f0e]' : 'text-white'}`}
                        >
                          {/* Subtle Grain Overlay */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 pointer-events-none opacity-15"
                            style={{
                              backgroundImage:
                                'radial-gradient(rgba(0,0,0,0.35) 1px, transparent 0)',
                              backgroundSize: '12px 12px',
                            }}
                          />
                          <span
                            className="relative z-10 text-xl sm:text-3xl font-black uppercase tracking-tight leading-none"
                            style={{ fontFamily: 'Archivo, Syne, sans-serif' }}
                          >
                            {tile.label}
                          </span>
                          <span className="relative z-10 text-[9px] sm:text-[11px] font-mono font-bold uppercase tracking-wider opacity-80">
                            {tile.sub}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Lightbox Modal on Clicking Any Mosaic Photo Tile */}
      {previewTile &&
        createPortal(
          <div
            onClick={() => setPreviewTile(null)}
            className="fixed inset-0 z-[110] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/15 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-white/10">
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    {previewTile.title}
                  </h4>
                  <p className="text-[11px] font-mono text-blue-600 dark:text-sky-400">
                    {previewTile.tag}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewTile(null)}
                  className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                  aria-label="Close preview"
                >
                  <FiX className="w-4 h-4" />
                </button>
              </div>

              <div
                className="w-full max-h-[65vh] flex items-center justify-center p-4"
                style={{ backgroundColor: previewTile.bg }}
              >
                <img
                  src={previewTile.src}
                  alt={previewTile.title}
                  className="max-h-[58vh] w-auto object-contain rounded-xl border-2 border-black shadow-lg"
                />
              </div>

              <div className="px-5 py-3.5 border-t border-slate-200 dark:border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const target = previewTile.target;
                    setPreviewTile(null);
                    if (target) scrollTo(target);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer"
                >
                  <span>Go to Section</span>
                  <FiExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default VisualGallery;
