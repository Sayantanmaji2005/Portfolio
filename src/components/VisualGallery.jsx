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
      {/* Editorial Archive Composition Frame (Light Red 2D Spider-Man Theme) */}
      <div className="relative rounded-[28px] overflow-hidden bg-[#FFF5F5] text-[#090B10] border-2 border-[#090B10] shadow-[8px_8px_0px_#090B10]">
        {/* 2D Light Red Comic Backdrop Layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'linear-gradient(135deg, #FFF7F7 0%, #FFE4E6 48%, #FECDD3 78%, #FFF5F5 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-65"
          style={{
            backgroundImage: 'radial-gradient(rgba(220, 38, 38, 0.14) 1.35px, transparent 1.35px)',
            backgroundSize: '20px 20px',
          }}
        />
        {/* 2D Corner Spider-Web SVG (Bottom-Left) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 280"
          className="pointer-events-none hidden sm:block absolute -bottom-4 -left-4 w-56 md:w-64 h-56 md:h-64 z-0 opacity-[0.16] text-[#090B10]"
          fill="none"
        >
          <path d="M0 280 L200 15 M0 280 L245 90 M0 280 L270 180 M0 280 L105 5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M0 212 Q54 210 82 175 Q70 138 34 120" stroke="#DC2626" strokeWidth="1.5" />
          <path d="M0 144 Q90 142 135 94 Q114 48 64 22" stroke="#1D4ED8" strokeWidth="1.5" />
        </svg>

        {/* Floating White Rounded-Bottom Header Card */}
        <header className="relative z-20 mx-3 sm:mx-8 bg-white rounded-b-[22px] border-x-[1.5px] border-b-[1.5px] border-[#090B10] shadow-[0_6px_0px_rgba(9,11,16,0.1)]">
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
                className="text-xl sm:text-2xl font-bold tracking-tight text-[#090B10] leading-none"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                SAYANTAN <span className="text-[#DC2626]">MTL</span>
              </div>
              <div className="text-[9px] font-mono uppercase tracking-[0.16em] text-slate-600 mt-1">
                AN ARCHIVE OF CODE CAST IN PRODUCTION
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="hidden md:inline-flex items-center gap-2 text-sm font-bold text-[#090B10] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                <span>Case Studies</span>
                <span className="w-6 h-6 rounded-full bg-[#1D4ED8] border border-[#090B10] text-white flex items-center justify-center">
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="px-4 sm:px-5 py-2 rounded-full bg-[#DC2626] text-white text-sm font-bold border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] hover:bg-[#b91c1c] transition-all cursor-pointer flex items-center gap-1.5"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                <span>Hire / Contact</span>
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </header>

        {/* Main Split Composition: Left Copy + Right 3-Column Infinite Mosaic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center px-5 sm:px-10 pt-10 pb-12 lg:py-0 lg:min-h-[640px] relative">
          {/* LEFT COLUMN: Semi-Handwritten Spider-Man 2D Headline + Larger Details + CTAs */}
          <div className="lg:col-span-5 space-y-6 relative z-10 lg:py-14">
            <span className="section-label">06 // Visual Build &amp; Credential Mosaic</span>

            <h3
              className="text-[44px] sm:text-[58px] xl:text-[66px] font-bold uppercase leading-[0.98] tracking-[-0.02em] text-[#090B10]"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              {headlineLines.map((line, i) => (
                <span key={line} className="block">
                  <motion.span
                    className={`block ${i === 1 ? 'text-[#DC2626]' : i === 2 ? 'text-[#1D4ED8]' : ''}`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.05 + i * 0.08,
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
              className="text-base sm:text-[18px] leading-relaxed text-slate-700 max-w-md"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              Sayantan Maji archives real-world software as live interfaces and verified credentials — an{' '}
              <strong className="text-[#090B10] font-bold">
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
                className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#DC2626] text-white text-sm sm:text-base font-bold border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] hover:bg-[#b91c1c] transition-colors cursor-pointer"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                <FiLayers className="w-4 h-4" />
                <span>Explore Builds</span>
              </button>

              <a
                href="/Sayantan_Maji_Resume.pdf"
                download="Sayantan_Maji_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border-[1.5px] border-[#090B10] text-[#090B10] text-sm sm:text-base font-bold shadow-[3px_3px_0px_#1D4ED8] hover:bg-blue-50 transition-colors cursor-pointer"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                <FiDownload className="w-4 h-4 text-[#1D4ED8]" />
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
            className="fixed inset-0 z-[110] bg-[#090B10]/65 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-2xl rounded-3xl bg-white border-2 border-[#090B10] shadow-[8px_8px_0px_#090B10] overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b-[1.5px] border-[#090B10]/15 bg-white">
                <div>
                  <h4
                    className="font-bold text-base sm:text-lg text-[#090B10]"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    {previewTile.title}
                  </h4>
                  <p
                    className="text-xs font-bold text-[#DC2626]"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    {previewTile.tag}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewTile(null)}
                  className="w-9 h-9 rounded-full bg-white border-[1.5px] border-[#090B10] hover:bg-red-50 text-[#090B10] hover:text-[#DC2626] shadow-[2px_2px_0px_#090B10] flex items-center justify-center cursor-pointer"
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
                  className="max-h-[58vh] w-auto object-contain rounded-xl border-2 border-[#090B10] shadow-[4px_4px_0px_#1D4ED8]"
                />
              </div>

              <div className="px-5 py-3.5 border-t-[1.5px] border-[#090B10]/15 bg-white flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const target = previewTile.target;
                    setPreviewTile(null);
                    if (target) scrollTo(target);
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#DC2626] hover:bg-[#b91c1c] border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] text-white text-sm font-bold cursor-pointer"
                  style={{ fontFamily: "'Kalam', cursive" }}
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
