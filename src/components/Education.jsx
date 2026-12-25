import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';
import { FiAward, FiCalendar, FiEye } from 'react-icons/fi';
import CertificateModal from './CertificateModal';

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
  },
  {
    institution: 'Radhamohanpur Vivekananda High School (H.S.), Medinipur',
    degree: 'Higher Secondary (Class XII, WBCHSE)',
    year: '2023',
    grade: '64.80%',
  },
  {
    institution: 'Radhamohanpur Vivekananda High School, Medinipur',
    degree: 'Secondary School (Class X, WBBSE)',
    year: '2021',
    grade: '92.60%',
  },
];

const EducationItem = ({ institution, degree, year, grade, certificateUrl, index, onViewCert }) => {
  const isEven = index % 2 === 0;

  return (
    <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between mb-12 w-full group">
      {/* Timeline Node */}
      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-30 flex items-center justify-center top-2 md:top-1/2 md:-translate-y-1/2">
        <motion.div
          className="w-5 h-5 rounded-full bg-white border flex items-center justify-center transition-colors shadow-sm"
          style={{ borderColor: '#2563EB', boxShadow: '0 0 12px rgba(37,99,235,0.18)' }}
          initial={{ scale: 0.7 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4, type: 'spring' }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
        </motion.div>
      </div>

      {/* Desktop Date Pill */}
      <div className={`hidden md:flex w-5/12 ${isEven ? 'md:order-1 justify-end pr-8' : 'md:order-3 justify-start pl-8'}`}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-sky-500/10 border border-sky-500/20 text-xs text-sky-600 font-mono font-semibold shadow-sm"
        >
          <FiCalendar className="w-3.5 h-3.5" />
          <span>{year}</span>
        </motion.div>
      </div>

      <div className="hidden md:block w-2/12 md:order-2" />

      {/* Content Bento Card */}
      <div className={`w-full md:w-5/12 pl-12 md:pl-0 ${isEven ? 'md:order-3 md:pl-8' : 'md:order-1 md:pr-8 md:text-right'}`}>
        <motion.div
          className="bento-card p-6 relative overflow-hidden group hover:border-sky-500/40 transition-all duration-300"
          initial={{ opacity: 0, x: isEven ? 30 : -30, y: 15 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Mobile Year Tag */}
          <div className="md:hidden inline-flex items-center gap-1.5 px-2.5 py-1 mb-3 rounded-lg bg-sky-500/10 border border-sky-500/20 text-xs text-sky-600 font-mono font-semibold">
            <FiCalendar className="w-3 h-3" />
            <span>{year}</span>
          </div>

          <h4
            className="text-base sm:text-lg font-bold group-hover:text-sky-600 transition-colors leading-tight text-slate-900"
            style={{ fontFamily: 'Syne, Outfit, sans-serif' }}
          >
            {institution}
          </h4>
          <h5 className="text-xs sm:text-sm font-medium mt-1 text-slate-600">
            {degree}
          </h5>

          <div className={`mt-4 flex items-center gap-2 text-xs font-mono ${isEven ? '' : 'md:justify-end'}`}>
            <span className="p-1 rounded-md bg-sky-500/10 border border-sky-500/20 text-sky-600">
              <FiAward className="w-3.5 h-3.5" />
            </span>
            <span className="text-slate-600">
              Score/ID: <span className="text-slate-900 font-bold">{grade}</span>
            </span>
          </div>

          {certificateUrl && (
            <div className={`mt-4 flex flex-col items-start ${isEven ? 'md:items-start' : 'md:items-end'}`}>
              <button
                type="button"
                onClick={() =>
                  onViewCert?.({
                    title: `${institution} Certification`,
                    issuer: institution,
                    url: certificateUrl,
                  })
                }
                className="inline-flex items-center gap-2 px-3.5 py-1.5 w-fit rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-mono text-xs font-bold shadow-md hover:shadow-sky-500/20 transition-all cursor-pointer hover:scale-105"
              >
                <FiEye className="w-3.5 h-3.5" />
                <span>View Certificate</span>
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

const Education = () => {
  const containerRef = useRef(null);
  const eduPicRef = useRef(null);
  const [selectedCert, setSelectedCert] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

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
    <section id="education" className="py-20 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            className="text-4xl sm:text-5xl md:text-6xl font-black mt-3 mb-4 tracking-tight text-slate-900"
            style={{ fontFamily: 'Syne, Outfit, sans-serif' }}
          >
            <span className="text-gradient">Education</span>
            <span> &amp; Certifications</span>
          </h3>
          <p className="text-base sm:text-lg max-w-xl leading-relaxed text-slate-600 font-medium">
            Academic journey from high school through undergraduate computer science engineering and professional certifications.
          </p>

          {/* Compact Credential Quick Highlights */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-mono font-bold text-slate-800 shadow-xs">
              <FiAward className="w-3.5 h-3.5 text-blue-600" />
              B.Tech CSE · 7.28 CGPA
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-mono font-bold text-blue-800 shadow-xs">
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

      {/* Clean Glowing Vertical Timeline (matching Work Experience) */}
      <div ref={containerRef} className="relative pt-4 pb-4">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-slate-200 z-0" />
        <motion.div
          className="absolute left-4 md:left-1/2 top-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-sky-500 via-indigo-500 to-purple-600 z-10"
          style={{ height: lineHeight, boxShadow: '0 0 10px rgba(56,189,248,0.6)' }}
        />

        <div className="relative z-20">
          {educationData.map((edu, index) => (
            <EducationItem
              key={edu.institution + edu.year}
              index={index}
              {...edu}
              onViewCert={setSelectedCert}
            />
          ))}
        </div>
      </div>

      {/* Certificate Viewer Modal */}
      <CertificateModal
        isOpen={!!selectedCert}
        onClose={() => setSelectedCert(null)}
        certificate={selectedCert}
      />
    </section>
  );
};

export default Education;
