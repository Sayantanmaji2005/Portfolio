import { motion } from 'framer-motion';
import { FiAward, FiBookOpen, FiCalendar, FiCamera, FiCode, FiMapPin } from 'react-icons/fi';
import { ComicClipShowcase } from './ComicClipShowcase';

const CDAC_HIGHLIGHTS = [
  { label: 'Duration', value: '05 Jan – 30 Jan 2026', accent: 'text-[#DC2626]', icon: FiCalendar },
  { label: 'Program Track', value: 'TRACK R&D · Cluster 2', accent: 'text-[#1D4ED8]', icon: FiAward },
  { label: 'Core Stack', value: 'MERN, Java & DBMS', accent: 'text-[#090B10]', icon: FiCode },
];

const ComicPhotoFrame = ({ src, alt, badgeText, badgeIcon: Icon, caption, delay = 0.14 }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45, delay }}
    className="relative rounded-[28px] border-[2.5px] border-[#090B10] bg-white p-2.5 sm:p-4 shadow-[10px_10px_0px_#090B10]"
  >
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

    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
      <span
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border-[1.5px] border-[#090B10] text-xs font-bold text-[#DC2626]"
        style={{ fontFamily: "'Kalam', cursive" }}
      >
        <Icon className="w-3.5 h-3.5" />
        {badgeText}
      </span>
      <span
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]"
        style={{ fontFamily: "'Kalam', cursive" }}
      >
        <FiMapPin className="w-3.5 h-3.5" />
        {caption}
      </span>
    </div>

    <div className="relative rounded-[20px] overflow-hidden border-[2px] border-[#090B10] bg-slate-900">
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-45 select-none"
      />
      <img
        src={src}
        alt={alt}
        className="relative z-10 w-full h-56 sm:h-72 lg:h-80 mx-auto object-contain block"
      />
    </div>
  </motion.div>
);

const CdacShowcase = ({ isOpen, originRect, onClose }) => {
  return (
    <ComicClipShowcase
      isOpen={isOpen}
      originRect={originRect}
      onClose={onClose}
      tagLabel="02 // FULL STACK INTERNSHIP · JAN 2026"
      title="C-DAC, Kolkata — Cohort & Certificate"
      subtitle="Training cum Internship under the TRACK R&D Program (Full Stack & Java – Cluster 2), mastering MERN development alongside an unforgettable batch."
      toolbarBadge={
        <span
          className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-white border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-xs font-bold text-[#1D4ED8]"
          style={{ fontFamily: "'Kalam', cursive" }}
        >
          C-DAC KOLKATA · JAN 2026
        </span>
      }
    >
      <div className="space-y-8">
        {/* 1 & 2. Memorable Cohort Photo + Official Certificate Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <ComicPhotoFrame
            src="/cdac-cohort.jpg"
            alt="C-DAC Kolkata Full Stack Internship Memorable Cohort Photo"
            badgeText="Memorable Cohort Photo"
            badgeIcon={FiCamera}
            caption="Batch · Jan 2026"
            delay={0.14}
          />

          <ComicPhotoFrame
            src="/CDAC_Certificate.jpeg"
            alt="C-DAC Kolkata Official Completion Certificate"
            badgeText="Official Certificate"
            badgeIcon={FiAward}
            caption="TRACK R&D · Cluster 2"
            delay={0.2}
          />
        </div>

        {/* Quick Comic Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CDAC_HIGHLIGHTS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.24 + idx * 0.08 }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border-[2px] border-[#090B10] bg-white p-4 sm:p-5 shadow-[5px_5px_0px_#090B10]"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className="text-xs font-bold uppercase tracking-wider text-slate-500"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    {stat.label}
                  </span>
                  <Icon className={`w-4 h-4 ${stat.accent}`} />
                </div>
                <div
                  className={`text-xl sm:text-2xl font-bold ${stat.accent}`}
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {stat.value}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Handwritten C-DAC Reflection Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.28 }}
          className="relative rounded-[24px] border-[2.5px] border-[#090B10] shadow-[8px_8px_0px_#090B10] overflow-hidden"
          style={{
            backgroundColor: '#FFFDF7',
            backgroundImage:
              'repeating-linear-gradient(to bottom, transparent 0px, transparent 34px, rgba(29, 78, 216, 0.14) 34px, rgba(29, 78, 216, 0.14) 35px)',
          }}
        >
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-0 bottom-0 left-12 w-[2px] bg-[#DC2626]/35"
          />

          <div className="p-6 sm:p-8 sm:pl-16">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border-[1.5px] border-[#090B10] text-xs font-bold text-[#DC2626]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                <FiBookOpen className="w-3.5 h-3.5" />
                Handwritten Internship Note
              </span>
              <span
                className="text-xs font-bold text-[#1D4ED8]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                CDAC Kolkata · 05 Jan – 30 Jan 2026
              </span>
            </div>

            <h3
              className="text-2xl sm:text-3xl font-bold text-[#090B10] mb-4"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              MERN Stack &amp; Team Memories at C-DAC Kolkata
            </h3>

            <div className="space-y-3.5">
              <p
                className="text-base sm:text-[18px] text-slate-800 leading-[35px]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                Spent an intense, rewarding January 2026 at C-DAC Kolkata building end-to-end full-stack applications with React.js, Node.js, Express.js, MongoDB, Java, and relational DBMS concepts.
              </p>
              <p
                className="text-base sm:text-[18px] text-slate-800 leading-[35px]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                Collaborating side by side in the classroom, debugging APIs together, and earning the official TRACK R&amp;D completion certificate made this cohort one of the most memorable milestones of my engineering journey.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </ComicClipShowcase>
  );
};

export default CdacShowcase;
