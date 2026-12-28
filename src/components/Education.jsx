import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';
import { FiAward, FiCalendar, FiEye, FiPlay, FiX } from 'react-icons/fi';
import ComicCertificateReveal from './ComicCertificateReveal';
import EducationShowcase from './EducationShowcase';

const educationData = [
  {
    institution: 'AIForEveryone',
    degree: 'Certified AI Builder (Level II) — AI for Engineers',
    year: 'May 18, 2026',
    grade: 'Certificate ID: CERT-9IB1WQ-TDMUYV',
    certificateUrl: '/Ai-cirtificate.jpeg',
  },
  {
    institution: 'C-DAC, Kolkata (TRACK R&D Program)',
    degree: 'Full Stack & Java – Cluster 2 (Training cum Internship)',
    year: 'January 2026',
    grade: 'Frontend, Backend, DBMS & Java',
    certificateUrl: '/CDAC_Certificate.jpeg',
  },
  {
    institution: 'Haldia Institute of Technology',
    degree: 'B.Tech. — Computer Science & Engineering',
    year: '2023 – 2027',
    grade: '7.28 / 10 CGPA',
    showcaseKey: 'hit',
  },
  {
    institution: 'Radhamohanpur Vivekananda High School (H.S.), Medinipur',
    degree: 'Higher Secondary (Class XII, WBCHSE)',
    year: '2023',
    grade: '64.80%',
    showcaseKey: 'class-12',
  },
  {
    institution: 'Radhamohanpur Vivekananda High School, Medinipur',
    degree: 'Secondary School (Class X, WBBSE)',
    year: '2021',
    grade: '92.60%',
    showcaseKey: 'class-10',
  },
];

const EducationItem = ({
  institution,
  degree,
  year,
  grade,
  certificateUrl,
  showcaseKey,
  index,
  isOpen,
  onToggleCert,
  onOpenShowcase,
}) => {
  const isEven = index % 2 === 0;

  return (
    <div className="mb-12 w-full">
    <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between w-full group">
      {/* Timeline Node */}
      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-30 flex items-center justify-center top-2 md:top-1/2 md:-translate-y-1/2">
        <motion.div
          className="w-5 h-5 rounded-full bg-white border-2 flex items-center justify-center transition-colors"
          style={{
            borderColor: isEven ? '#DC2626' : '#1D4ED8',
            boxShadow: '2px 2px 0px #090B10',
          }}
          initial={{ scale: 0.7 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4, type: 'spring' }}
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: isEven ? '#DC2626' : '#1D4ED8' }}
          />
        </motion.div>
      </div>

      {/* Desktop Date Pill (2D Handwritten Comic Pill) */}
      <div className={`hidden md:flex w-5/12 ${isEven ? 'md:order-1 justify-end pr-8' : 'md:order-3 justify-start pl-8'}`}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-[1.5px] border-[#090B10] text-sm font-bold ${
            isEven
              ? 'text-[#DC2626] shadow-[3px_3px_0px_#1D4ED8]'
              : 'text-[#1D4ED8] shadow-[3px_3px_0px_#DC2626]'
          }`}
          style={{ fontFamily: "'Kalam', cursive" }}
        >
          <FiCalendar className="w-3.5 h-3.5" />
          <span>{year}</span>
        </motion.div>
      </div>

      <div className="hidden md:block w-2/12 md:order-2" />

      {/* Content Bento Card */}
      <div className={`w-full md:w-5/12 pl-12 md:pl-0 ${isEven ? 'md:order-3 md:pl-8' : 'md:order-1 md:pr-8 md:text-right'}`}>
        <motion.div
          className="bento-card p-6 relative overflow-hidden group transition-all duration-300"
          initial={{ opacity: 0, x: isEven ? 30 : -30, y: 15 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Mobile Year Tag */}
          <div
            className="md:hidden inline-flex items-center gap-1.5 px-3 py-0.5 mb-3 rounded-full bg-red-50 border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-xs text-[#DC2626] font-bold"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            <FiCalendar className="w-3 h-3" />
            <span>{year}</span>
          </div>

          <h4
            className="text-lg sm:text-xl font-bold group-hover:text-[#DC2626] transition-colors leading-tight text-[#090B10]"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            {institution}
          </h4>
          <h5
            className="text-sm sm:text-base font-medium mt-1 text-slate-700"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            {degree}
          </h5>

          <div
            className={`mt-4 flex items-center justify-between gap-3 text-xs sm:text-sm font-bold ${
              showcaseKey ? (isEven ? 'md:flex-row' : 'md:flex-row-reverse') : isEven ? '' : 'md:justify-end'
            }`}
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            <div className="flex items-center gap-2">
              <span className="p-1 rounded-md bg-blue-50 border border-[#090B10]/60 text-[#1D4ED8]">
                <FiAward className="w-3.5 h-3.5" />
              </span>
              <span className="text-slate-600">
                Score/ID: <span className="text-[#090B10] font-bold">{grade}</span>
              </span>
            </div>

            {showcaseKey && (
              <button
                type="button"
                onClick={(e) =>
                  onOpenShowcase(showcaseKey, e.currentTarget.getBoundingClientRect())
                }
                title={`Open ${institution} Showcase`}
                aria-label={`Open ${institution} Showcase`}
                className="w-11 h-11 rounded-full border-[1.5px] border-[#090B10] bg-white flex items-center justify-center text-[#DC2626] shadow-[3px_3px_0px_#090B10] hover:scale-110 transition-transform cursor-pointer shrink-0"
              >
                <FiPlay className="w-4 h-4 ml-0.5 fill-current" />
              </button>
            )}
          </div>

          {certificateUrl && (
            <div className={`mt-4 flex flex-col items-start ${isEven ? 'md:items-start' : 'md:items-end'}`}>
              <button
                type="button"
                onClick={onToggleCert}
                className={`inline-flex items-center gap-2 px-4 py-1.5 w-fit rounded-full text-white text-sm font-bold border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] transition-all cursor-pointer hover:scale-105 ${
                  isOpen
                    ? 'bg-[#090B10] hover:bg-slate-800'
                    : 'bg-[#1D4ED8] hover:bg-[#1e40af]'
                }`}
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {isOpen ? (
                  <>
                    <FiX className="w-3.5 h-3.5" />
                    <span>Hide Certificate</span>
                  </>
                ) : (
                  <>
                    <FiEye className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </>
                )}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>

    <AnimatePresence initial={false}>
      {isOpen && certificateUrl && (
        <div className="w-full max-w-3xl mx-auto pl-12 md:pl-0 mt-3">
          <ComicCertificateReveal
            certificate={{
              title: `${institution} Certification`,
              issuer: `${degree} · ${year}`,
              url: certificateUrl,
            }}
            onClose={onToggleCert}
          />
        </div>
      )}
    </AnimatePresence>
    </div>
  );
};

const Education = () => {
  const containerRef = useRef(null);
  const eduPicRef = useRef(null);
  const [openCertIndex, setOpenCertIndex] = useState(null);
  const [showcaseState, setShowcaseState] = useState({ key: null, rect: null });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const { scrollYProgress: eduPicScroll } = useScroll({
    target: eduPicRef,
    offset: ['start 96%', 'start 36%'],
  });
  const smoothEduPicScroll = useSpring(eduPicScroll, { stiffness: 120, damping: 24, mass: 0.35 });
  const eduPicY = useTransform(smoothEduPicScroll, [0, 1], [38, 0]);
  const eduPicScale = useTransform(smoothEduPicScroll, [0, 1], [0.9, 1]);
  const eduPicRotate = useTransform(smoothEduPicScroll, [0, 1], [2.4, 0]);
  const eduPicOpacity = useTransform(smoothEduPicScroll, [0, 0.3, 1], [0.15, 0.9, 1]);

  return (
    <section id="education" className="py-20 relative z-10 w-full overflow-hidden">
      {/* ── EDUCATION & CERTIFICATIONS SPIDER-MAN SKYLINE BACKGROUND + 2D WEBS ── */}
      <div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-white"
        style={{ transform: 'translateZ(0)' }}
      >
        <img
          src="/edu-spidey-bg.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-[50%_26%] opacity-[0.40] sm:opacity-[0.44] saturate-[0.92] brightness-[1.04] contrast-[0.98] select-none"
        />

        {/* Smooth White Top & Bottom Seamless Fade */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-white via-white/30 to-white"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 32% 45%, rgba(255, 255, 255, 0.52) 0%, rgba(255, 255, 255, 0.16) 55%, transparent 82%)',
          }}
        />

        {/* Top-Left 2D Comic Spider-Web SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 280"
          className="hidden sm:block absolute top-0 -left-4 w-52 md:w-64 h-52 md:h-64 opacity-[0.15] text-[#090B10]"
          fill="none"
        >
          <path d="M0 0 L200 260 M0 0 L245 180 M0 0 L270 95 M0 0 L100 275 M0 0 L270 30" stroke="currentColor" strokeWidth="1.5" />
          <path d="M58 0 Q56 50 90 80 Q128 64 148 32" stroke="#DC2626" strokeWidth="1.5" />
          <path d="M124 0 Q116 98 172 148 Q218 122 242 68" stroke="#1D4ED8" strokeWidth="1.5" />
        </svg>

        {/* Bottom-Right 2D Comic Spider-Web SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 280"
          className="hidden sm:block absolute -bottom-4 -right-4 w-52 md:w-64 h-52 md:h-64 opacity-[0.15] text-[#090B10]"
          fill="none"
        >
          <path d="M280 280 L80 15 M280 280 L30 90 M280 280 L5 180 M280 280 L175 5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M280 212 Q226 210 198 175 Q210 138 246 120" stroke="#1D4ED8" strokeWidth="1.5" />
          <path d="M280 144 Q190 142 145 94 Q166 48 216 22" stroke="#DC2626" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Split Editorial Showcase Header (Heading Left + Floating Scroll-Animated Illustration Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-16">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 text-left"
        >
          <span className="section-label">04 // Academics &amp; Certifications</span>
          <h3
            className="text-4xl sm:text-5xl md:text-6xl font-bold mt-3 mb-4 tracking-tight text-[#090B10]"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            <span className="text-gradient">Education</span>
            <span> &amp; Certifications</span>
          </h3>
          <p
            className="text-base sm:text-[19px] max-w-xl leading-relaxed text-slate-700 font-normal"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            Academic journey from high school through undergraduate computer science engineering and professional certifications.
          </p>

          {/* Compact Credential Quick Highlights */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border-[1.5px] border-[#090B10] text-sm font-bold text-[#090B10] shadow-[2px_2px_0px_#090B10]"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              <FiAward className="w-4 h-4 text-[#DC2626]" />
              B.Tech CSE · 7.28 CGPA
            </span>
            <span
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border-[1.5px] border-[#090B10] text-sm font-bold text-[#1D4ED8] shadow-[2px_2px_0px_#090B10]"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              AI Builder L2 &amp; C-DAC Certified
            </span>
          </div>
        </motion.div>

        {/* Right Column: Open-Canvas Floating Trophy & Certificate Cutout (Unclipped Sneaker & Ribbon) */}
        <div
          ref={eduPicRef}
          className="lg:col-span-6 relative flex items-center justify-center lg:justify-end"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-[420px] h-64 rounded-full opacity-80"
            style={{
              background: 'radial-gradient(circle, rgba(37, 99, 235, 0.1) 0%, rgba(250, 204, 21, 0.06) 45%, transparent 72%)',
            }}
          />
          <motion.img
            src="/education-sayantan.png"
            alt="Sayantan Maji — Education & Certifications"
            style={{
              y: eduPicY,
              scale: eduPicScale,
              rotate: eduPicRotate,
              opacity: eduPicOpacity,
              transformOrigin: 'center center',
              willChange: 'transform, opacity',
            }}
            className="relative z-10 w-full max-w-[440px] sm:max-w-[520px] h-auto object-contain drop-shadow-[0_18px_30px_rgba(15,23,42,0.14)]"
          />
        </div>
      </div>

      {/* Clean Glowing Vertical Timeline (GPU transform-only scaleY — zero scroll reflow) */}
      <div ref={containerRef} className="relative pt-4 pb-4">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2.5px] -translate-x-1/2 bg-[#090B10]/15 z-0" />
        <motion.div
          className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2.5px] -translate-x-1/2 bg-gradient-to-b from-[#DC2626] via-[#1D4ED8] to-[#090B10] z-10 origin-top"
          style={{
            scaleY: lineScale,
            willChange: 'transform',
            boxShadow: '0 0 10px rgba(29,78,216,0.45)',
          }}
        />

        <div className="relative z-20">
          {educationData.map((edu, index) => (
            <EducationItem
              key={edu.institution + edu.year}
              index={index}
              {...edu}
              isOpen={openCertIndex === index}
              onToggleCert={() =>
                setOpenCertIndex((prev) => (prev === index ? null : index))
              }
              onOpenShowcase={(key, rect) => setShowcaseState({ key, rect })}
            />
          ))}
        </div>
      </div>
      </div>

      <EducationShowcase
        showcaseKey={showcaseState.key}
        originRect={showcaseState.rect}
        onClose={() => setShowcaseState({ key: null, rect: null })}
      />
    </section>
  );
};

export default Education;
