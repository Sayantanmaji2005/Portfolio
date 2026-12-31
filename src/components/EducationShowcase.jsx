import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiAward,
  FiBookOpen,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiCode,
  FiCpu,
  FiEye,
  FiFileText,
  FiLayers,
  FiLock,
  FiMapPin,
  FiTrendingUp,
  FiX,
  FiZoomIn,
  FiZoomOut,
} from 'react-icons/fi';
import { ComicClipShowcase } from './ComicClipShowcase';

const SHOWCASE_CONFIGS = {
  hit: {
    tagLabel: '01 // B.TECH CSE · 2023 – 2027',
    title: 'Haldia Institute of Technology',
    subtitle:
      'ICARE Complex, Hatiberia, Haldia, Purba Medinipur, West Bengal — pursuing B.Tech. in Computer Science & Engineering.',
    badgeText: 'HIT HALDIA · 7.28 CGPA',
    photoSrc: '/hit-campus.jpg',
    photoAlt: 'Haldia Institute of Technology Campus',
    photoCaption: 'HIT Main Campus · Haldia, West Bengal (Est. 1996)',
    noteBadge: 'Handwritten Campus Notes',
    noteMeta: 'Autonomous · AICTE Approved · MAKAUT',
    pdfTitle: 'HIT_BTech_CSE_Sem1_to_5_Results.pdf',
    viewButtonText: 'View Results',
    hideButtonText: 'Hide Results',
    documents: [
      {
        tab: 'Sem 1 · SGPA 7.1',
        title: 'First Year 1st Semester Grade Card (2023-24)',
        meta: 'SGPA: 7.1 · Result: P · Haldia, 20th June 2024',
        src: '/hit-sem-1.jpg',
      },
      {
        tab: 'Sem 2 · SGPA 6.26',
        title: 'First Year 2nd Semester Grade Card (2023-24)',
        meta: 'SGPA: 6.26 · YGPA: 6.71 · Haldia, 22nd July 2024',
        src: '/hit-sem-2.jpg',
      },
      {
        tab: 'Sem 3 · SGPA 6.81',
        title: 'Second Year 3rd Semester Grade Card (2024-25)',
        meta: 'SGPA: 6.81 · Result: P · Haldia, 21st February 2025',
        src: '/hit-sem-3.jpg',
      },
      {
        tab: 'Sem 4 · SGPA 7.5',
        title: 'Second Year 4th Semester Grade Card (2024-25)',
        meta: 'SGPA: 7.5 · YGPA: 7.16 · Haldia, 8th July 2025',
        src: '/hit-sem-4.jpg',
      },
      {
        tab: 'Sem 5 · SGPA 8',
        title: 'Third Year 5th Semester Grade Card (2025-26)',
        meta: 'SGPA: 8 · Result: P · Haldia, 16th January 2026',
        src: '/hit-sem-5.jpg',
      },
    ],
    handwrittenNoteTitle: 'My Engineering Journey at HIT — Field Notes',
    handwrittenParagraphs: [
      'Currently pursuing my B.Tech. in Computer Science & Engineering (2023 – 2027) at Haldia Institute of Technology, an autonomous engineering institute affiliated with MAKAUT.',
      'Holding a steady 7.28 / 10 CGPA while diving deep into Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, Object-Oriented Java, and Full-Stack MERN systems.',
      'Beyond lectures and labs, HIT’s coding culture and tech arenas gave me the playground to collaborate with peers, ship production-grade AI web apps, and bridge academic theory with industry R&D programs like C-DAC Kolkata and AIForEveryone.',
    ],
    stats: [
      { label: 'Cumulative GPA', value: '7.28 / 10', accent: 'text-[#DC2626]', icon: FiAward },
      { label: 'Degree & Affiliation', value: 'B.Tech CSE · MAKAUT', accent: 'text-[#1D4ED8]', icon: FiCpu },
      { label: 'Campus Location', value: 'Haldia · 2023–27', accent: 'text-[#090B10]', icon: FiMapPin },
    ],
    highlightsHeading: 'College Details & Focus Areas',
    highlights: [
      {
        tag: 'CORE COMPUTER SCIENCE',
        title: 'DSA, DBMS, OS & System Design',
        desc: 'Core semester coursework covering algorithmic problem solving, relational & MongoDB database architecture, operating systems, and software engineering.',
        icon: FiLayers,
        badgeColor: 'bg-blue-50 text-[#1D4ED8]',
      },
      {
        tag: 'FULL-STACK & AI LABS',
        title: 'Java, MERN Stack & AI Engineering',
        desc: 'Hands-on building across React 18, Node.js, Express, Java backends, REST APIs, and modern generative AI workflows.',
        icon: FiCode,
        badgeColor: 'bg-red-50 text-[#DC2626]',
      },
      {
        tag: 'CAMPUS TECH ARENA',
        title: 'Innovation Events & Peer Collaboration',
        desc: 'Active participation in HIT innovation arenas, coding sessions, and team builds converting ideas into deployed software.',
        icon: FiTrendingUp,
        badgeColor: 'bg-amber-50 text-amber-700',
      },
      {
        tag: 'INDUSTRY BRIDGE',
        title: 'C-DAC R&D & Certified AI Builder L2',
        desc: 'Complemented campus engineering with practical R&D training at C-DAC Kolkata and Certified AI Builder (Level II).',
        icon: FiCheckCircle,
        badgeColor: 'bg-emerald-50 text-emerald-700',
      },
    ],
  },
  'class-12': {
    tagLabel: '02 // HIGHER SECONDARY · WBCHSE 2023',
    title: 'Radhamohanpur Vivekananda High School (H.S.)',
    subtitle:
      'Higher Secondary (Class XII, WBCHSE) in Radhamohanpur, Debra, Paschim Medinipur — sharpening analytical logic and scientific problem-solving before B.Tech.',
    badgeText: 'CLASS XII · 64.80%',
    photoSrc: '/school-class12.jpg',
    photoAlt: 'Radhamohanpur Vivekananda High School (H.S.) Block C Campus',
    photoCaption: 'RVHS (H.S.) Block C · Radhamohanpur, Medinipur',
    noteBadge: 'Handwritten H.S. Notes',
    noteMeta: 'WBCHSE (10+2) · Est. 1948',
    handwrittenNoteTitle: 'Higher Secondary Chapters — Block C Memories',
    handwrittenParagraphs: [
      'Completed my Higher Secondary (Class XII) education in 2023 under WBCHSE at Radhamohanpur Vivekananda High School (H.S.), Paschim Medinipur, securing 64.80% aggregate.',
      'Those two pivotal 10+2 years in Block C pushed my curiosity toward quantitative reasoning, mathematics, physics, and logical problem structuring.',
      'Preparing alongside friends and mentors here built the determination that guided my step into Computer Science & Engineering at Haldia Institute of Technology later that year.',
    ],
    scoreValue: '64.80%',
    scoreNumeric: 64.8,
    boardLabel: 'WBCHSE Board Examination · 2023',
    streamLabel: 'Higher Secondary (10+2) · Radhamohanpur, Medinipur',
    pdfTitle: 'Higher_Secondary_2023.pdf',
    documents: [
      {
        tab: 'Page 1 · Registration',
        title: 'WBCHSE Class XI–XII Registration Certificate',
        meta: 'Reg. No. 3211140736 · Dated 25.03.2022',
        src: '/class12-doc-1.jpg',
      },
      {
        tab: 'Page 2 · Admit Card',
        title: 'Higher Secondary Examination 2023 Admit Card',
        meta: 'Roll 321211 No. 1138 · Inst. Code 205134',
        src: '/class12-doc-2.jpg',
      },
      {
        tab: 'Page 3 · Certificate',
        title: 'Higher Secondary Examination 2023 Passing Certificate',
        meta: 'Overall Grade: B+ · Dated 24th May, 2023',
        src: '/class12-doc-3.jpg',
      },
      {
        tab: 'Page 4 · Mark Sheet',
        title: 'Official WBCHSE Mark-Sheet 2023',
        meta: 'Grand Total: 324 · Result: PASSED · Overall Grade: B+',
        src: '/class12-doc-4.jpg',
      },
    ],
    stats: [
      { label: 'Board Aggregate', value: '64.80%', accent: 'text-[#DC2626]', icon: FiAward },
      { label: 'Examination Board', value: 'WBCHSE · Class XII', accent: 'text-[#1D4ED8]', icon: FiBookOpen },
      { label: 'Graduation Year', value: '2023 · Medinipur', accent: 'text-[#090B10]', icon: FiMapPin },
    ],
    highlightsHeading: 'Academic Breakdown',
    highlights: [
      {
        tag: 'QUANTITATIVE CORE',
        title: 'Higher Secondary Mathematics & Logic',
        desc: 'Built core analytical foundations across calculus, algebra, probability, and structured problem solving for engineering.',
        icon: FiCpu,
        badgeColor: 'bg-blue-50 text-[#1D4ED8]',
      },
      {
        tag: 'SCIENTIFIC METHOD',
        title: 'Physics, Analytical Models & Lab Work',
        desc: 'Hands-on laboratory experimentation and quantitative analysis bridging physical intuition with computational thinking.',
        icon: FiLayers,
        badgeColor: 'bg-red-50 text-[#DC2626]',
      },
      {
        tag: 'CAREER BRIDGE',
        title: 'Engineering Entrance & CSE Preparation',
        desc: 'Focused preparation leading into Computer Science & Engineering admission at Haldia Institute of Technology in 2023.',
        icon: FiTrendingUp,
        badgeColor: 'bg-amber-50 text-amber-700',
      },
      {
        tag: 'ACADEMIC FOCUS',
        title: 'Structured Study & Technical Curiosity',
        desc: 'Translated high school discipline into continuous self-learning in programming fundamentals and web technologies.',
        icon: FiCode,
        badgeColor: 'bg-emerald-50 text-emerald-700',
      },
    ],
  },
  'class-10': {
    tagLabel: '03 // SECONDARY SCHOOL · WBBSE 2021',
    title: 'Radhamohanpur Vivekananda High School',
    subtitle:
      'Secondary School (Class X, WBBSE) in Radhamohanpur, Debra, Medinipur — achieving 92.60% distinction with high academic standing.',
    badgeText: 'CLASS X · 92.60% DISTINCTION',
    photoSrc: '/school-class10.jpg',
    photoAlt: 'Radhamohanpur Vivekananda High School Courtyard Campus',
    photoCaption: 'RVHS Main Campus Courtyard · Radhamohanpur, Medinipur',
    noteBadge: 'Handwritten Madhyamik Notes',
    noteMeta: 'WBBSE Class X · Est. 1948',
    handwrittenNoteTitle: 'Where the Foundation Began — Class X Distinction',
    handwrittenParagraphs: [
      'Completed my Secondary (Class X / Madhyamik) schooling in 2021 under WBBSE at Radhamohanpur Vivekananda High School, Paschim Medinipur, graduating with a 92.60% aggregate.',
      'From morning assemblies near the iconic pond courtyard to long revision evenings, those school years shaped my curiosity in mathematics, science, and disciplined problem solving.',
      'Earning First Division Star marks in 2021 gave me the confidence to pursue higher sciences and eventually step into software architecture and AI building.',
    ],
    scoreValue: '92.60%',
    scoreNumeric: 92.6,
    boardLabel: 'WBBSE Madhyamik Distinction · 2021',
    streamLabel: 'Secondary Education (Class X) · Radhamohanpur, Medinipur',
    pdfTitle: 'Madhyamik_Pariksha_2021.pdf',
    documents: [
      {
        tab: '01 · Registration',
        title: 'WBBSE Class IX Registration Certificate',
        meta: 'Serial No. RM/073780 · Reg. No. 5201-037179 · Oct 2020',
        src: '/class10-doc-1.jpg',
      },
      {
        tab: '02 · Admit Card',
        title: 'Madhyamik Pariksha (Secondary Examination) 2021 Admit',
        meta: 'Roll 401151N · No. 0033 · Index L1-199',
        src: '/class10-doc-2.jpg',
      },
      {
        tab: '03 · Certificate',
        title: 'Madhyamik Pariksha Passing Certificate (2021)',
        meta: 'Overall Grade: AA · Dated 20th July, 2021',
        src: '/class10-doc-3.jpg',
      },
      {
        tab: '04 · Mark Sheet',
        title: 'Official WBBSE Mark Sheet (All Subjects AA)',
        meta: 'Grand Total: 643 · Result: P · Overall Grade: AA',
        src: '/class10-doc-4.jpg',
      },
    ],
    stats: [
      { label: 'Board Aggregate', value: '92.60%', accent: 'text-[#DC2626]', icon: FiAward },
      { label: 'Academic Standing', value: 'First Division Star', accent: 'text-[#1D4ED8]', icon: FiTrendingUp },
      { label: 'Examination Board', value: 'WBBSE · 2021', accent: 'text-[#090B10]', icon: FiBookOpen },
    ],
    highlightsHeading: 'Academic Breakdown',
    highlights: [
      {
        tag: 'STAR DISTINCTION',
        title: '92.60% Aggregate Board Result',
        desc: 'Earned top-tier distinction marks in the West Bengal Board of Secondary Education (WBBSE) 2021 examination.',
        icon: FiAward,
        badgeColor: 'bg-red-50 text-[#DC2626]',
      },
      {
        tag: 'STEM EXCELLENCE',
        title: 'Mathematics & Physical Science Mastery',
        desc: 'Demonstrated strong aptitude in Euclidean geometry, algebra, arithmetic reasoning, and foundational physical sciences.',
        icon: FiCpu,
        badgeColor: 'bg-blue-50 text-[#1D4ED8]',
      },
      {
        tag: 'FOUNDATIONAL SPARK',
        title: 'Early Analytical & Problem-Solving Mindset',
        desc: 'Established the curiosity and consistency that powered later transitions into software engineering and AI building.',
        icon: FiCheckCircle,
        badgeColor: 'bg-emerald-50 text-emerald-700',
      },
      {
        tag: 'MEDINIPUR ROOTS',
        title: 'Consistent Merit & Classroom Discipline',
        desc: 'Recognized for steady academic execution across all compulsory secondary subjects at Radhamohanpur Vivekananda High School.',
        icon: FiBookOpen,
        badgeColor: 'bg-amber-50 text-amber-700',
      },
    ],
  },
};

const ScoreProgressDial = ({ scoreValue, scoreNumeric, boardLabel, streamLabel }) => {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - scoreNumeric / 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.16 }}
      className="relative rounded-[28px] border-[2.5px] border-[#090B10] bg-white p-6 sm:p-8 shadow-[10px_10px_0px_#090B10] overflow-hidden"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] z-0 overflow-visible"
        viewBox="0 0 1000 320"
        preserveAspectRatio="none"
      >
        <motion.rect
          x="4"
          y="4"
          width="992"
          height="312"
          rx="22"
          fill="none"
          stroke="#090B10"
          strokeWidth="2.5"
          strokeDasharray="14 10"
          animate={{ strokeDashoffset: [0, -48] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="12"
              />
              <motion.circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="url(#eduScoreGrad)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: targetOffset }}
                transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
              <defs>
                <linearGradient id="eduScoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#DC2626" />
                  <stop offset="100%" stopColor="#1D4ED8" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className="text-2xl font-bold text-[#090B10]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {scoreValue}
              </span>
              <span
                className="text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                Score
              </span>
            </div>
          </div>

          <div>
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border-[1.5px] border-[#090B10] text-xs font-bold text-[#DC2626] mb-2"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              <FiAward className="w-3.5 h-3.5" />
              {boardLabel}
            </span>
            <h3
              className="text-2xl sm:text-3xl font-bold text-[#090B10]"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              Verified Academic Record
            </h3>
            <p
              className="text-sm sm:text-base text-slate-600 mt-1"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              {streamLabel}
            </p>
          </div>
        </div>

        <div
          className="px-4 py-2 rounded-2xl bg-[#090B10] text-white border-[2px] border-[#090B10] shadow-[4px_4px_0px_#DC2626] text-xs sm:text-sm font-bold tracking-wide uppercase"
          style={{ fontFamily: "'Kalam', cursive" }}
        >
          Spider-Verse Folio // Archive
        </div>
      </div>
    </motion.div>
  );
};

const PdfPageCanvas = ({ src, alt, zoomPct }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    let cancelled = false;

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (cancelled || !canvasRef.current) return;
      const ctx = canvasRef.current.getContext('2d');
      if (!ctx) return;

      canvasRef.current.width = img.naturalWidth;
      canvasRef.current.height = img.naturalHeight;
      ctx.clearRect(0, 0, img.naturalWidth, img.naturalHeight);
      ctx.drawImage(img, 0, 0);
    };
    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        width: zoomPct <= 100 ? 'auto' : `${zoomPct}%`,
        maxWidth: zoomPct <= 100 ? '100%' : 'none',
        maxHeight: zoomPct <= 100 ? `${Math.round(4.7 * zoomPct)}px` : 'none',
        height: 'auto',
      }}
      className="block mx-auto bg-white rounded-xl border-[1.5px] border-[#090B10] shadow-[5px_5px_0px_rgba(9,11,16,0.18)] select-none pointer-events-none"
    />
  );
};

const ViewOnlyPdfViewer = ({
  pdfTitle = 'Academic_Records.pdf',
  viewButtonText = 'View PDF',
  hideButtonText = 'Hide PDF',
  documents,
}) => {
  const scrollRef = useRef(null);
  const pageRefs = useRef([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [activePage, setActivePage] = useState(0);
  const [zoomPct, setZoomPct] = useState(100);
  const total = documents.length;

  const jumpToPage = (idx) => {
    const target = pageRefs.current[idx];
    if (!target) return;
    setActivePage(idx);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleScroll = () => {
    const root = scrollRef.current;
    if (!root) return;
    const midY = root.scrollTop + root.clientHeight * 0.42;
    let bestIdx = 0;
    let bestDist = Infinity;

    pageRefs.current.forEach((el, idx) => {
      if (!el) return;
      const center = el.offsetTop + el.offsetHeight / 2;
      const dist = Math.abs(center - midY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });

    setActivePage((prev) => (prev === bestIdx ? prev : bestIdx));
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Compact Closed Launcher Bar — Click "View PDF" to Open Viewer */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.16 }}
        className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] border-[2px] border-[#090B10] bg-white px-4 sm:px-6 py-4 shadow-[6px_6px_0px_#090B10]"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-red-50 border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-[#DC2626] shrink-0">
            <FiFileText className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <p
              className="text-base sm:text-lg font-bold text-[#090B10] truncate"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              {pdfTitle}
            </p>
            <p
              className="text-xs sm:text-sm text-slate-600 font-bold flex flex-wrap items-center gap-1.5"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              <FiLock className="w-3 h-3 text-[#DC2626]" />
              <span>{total} Official Pages · View Only (No Download)</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-white text-sm font-bold border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] transition-all cursor-pointer hover:scale-105 ${
            isExpanded
              ? 'bg-[#090B10] hover:bg-slate-800'
              : 'bg-[#DC2626] hover:bg-[#b91c1c]'
          }`}
          style={{ fontFamily: "'Kalam', cursive" }}
        >
          {isExpanded ? (
            <>
              <FiX className="w-4 h-4" />
              <span>{hideButtonText}</span>
            </>
          ) : (
            <>
              <FiEye className="w-4 h-4" />
              <span>{viewButtonText}</span>
            </>
          )}
        </button>
      </motion.div>

      {/* Expandable 2D Comic PDF Reader (Only Opens After Clicking View PDF) */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            className="mt-5 relative rounded-[28px] border-[2.5px] border-[#090B10] bg-white shadow-[10px_10px_0px_#090B10] overflow-hidden select-none"
          >
      {/* Top 2D Light Comic PDF Header Bar (Warm Cream Paper + Ink Controls, Strictly No Download) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#FFFDF7] border-b-[2px] border-[#090B10]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#DC2626] border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-white shrink-0">
            <FiFileText className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <p
              className="text-sm sm:text-base font-bold text-[#090B10] truncate"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              {pdfTitle}
            </p>
            <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1D4ED8]">
              Official Board PDF · {total} Pages
            </p>
          </div>
        </div>

        {/* Center Page & Zoom Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => jumpToPage(Math.max(0, activePage - 1))}
            disabled={activePage === 0}
            aria-label="Previous PDF page"
            className="w-8 h-8 rounded-full bg-white hover:bg-red-50 disabled:opacity-40 border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] flex items-center justify-center text-[#090B10] cursor-pointer disabled:cursor-default transition-colors"
          >
            <FiChevronLeft className="w-4 h-4" />
          </button>

          <span
            className="px-3 py-1 rounded-full bg-white border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-xs font-bold text-[#090B10]"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            {activePage + 1} / {total}
          </span>

          <button
            type="button"
            onClick={() => jumpToPage(Math.min(total - 1, activePage + 1))}
            disabled={activePage === total - 1}
            aria-label="Next PDF page"
            className="w-8 h-8 rounded-full bg-[#090B10] hover:bg-[#DC2626] disabled:opacity-40 text-white border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#1D4ED8] flex items-center justify-center cursor-pointer disabled:cursor-default transition-colors"
          >
            <FiChevronRight className="w-4 h-4" />
          </button>

          <span className="hidden sm:inline-block w-[1.5px] h-5 bg-[#090B10]/15 mx-1" />

          <button
            type="button"
            onClick={() => setZoomPct((z) => Math.max(75, z - 25))}
            disabled={zoomPct <= 75}
            aria-label="Zoom out PDF"
            className="w-8 h-8 rounded-full bg-white hover:bg-blue-50 disabled:opacity-40 border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] flex items-center justify-center text-[#090B10] cursor-pointer disabled:cursor-default transition-colors"
          >
            <FiZoomOut className="w-3.5 h-3.5" />
          </button>
          <span
            className="text-xs font-bold w-11 text-center text-[#090B10]"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            {zoomPct}%
          </span>
          <button
            type="button"
            onClick={() => setZoomPct((z) => Math.min(175, z + 25))}
            disabled={zoomPct >= 175}
            aria-label="Zoom in PDF"
            className="w-8 h-8 rounded-full bg-white hover:bg-blue-50 disabled:opacity-40 border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] flex items-center justify-center text-[#090B10] cursor-pointer disabled:cursor-default transition-colors"
          >
            <FiZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right Security Pill (View Only — No Download) */}
        <span
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-50 border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-[#DC2626] text-xs font-bold"
          style={{ fontFamily: "'Kalam', cursive" }}
        >
          <FiLock className="w-3 h-3" />
          View Only · No Download
        </span>
      </div>

      {/* Quick Page Jump Strip */}
      <div className="flex flex-wrap items-center gap-2 px-4 sm:px-6 py-2.5 bg-white border-b-[1.5px] border-[#090B10]/15">
        {documents.map((doc, idx) => {
          const active = idx === activePage;
          return (
            <button
              key={doc.tab}
              type="button"
              onClick={() => jumpToPage(idx)}
              className={`px-3.5 py-1 rounded-full border-[1.5px] text-xs font-bold transition-all cursor-pointer ${
                active
                  ? 'bg-[#1D4ED8] text-white border-[#090B10] shadow-[2.5px_2.5px_0px_#090B10]'
                  : 'bg-[#F8FAFC] text-[#090B10] border-[#090B10]/30 hover:border-[#1D4ED8] hover:bg-blue-50'
              }`}
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              {doc.tab}
            </button>
          );
        })}
      </div>

      {/* Continuous Scrollable Light Editorial PDF Sheet Area */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        onContextMenu={(e) => e.preventDefault()}
        className="relative overflow-auto max-h-[540px] sm:max-h-[640px] p-4 sm:p-7 space-y-6"
        style={{
          backgroundColor: '#F3F6FB',
          backgroundImage: 'radial-gradient(rgba(29, 78, 216, 0.1) 1.2px, transparent 1.2px)',
          backgroundSize: '20px 20px',
        }}
      >
        {documents.map((doc, idx) => (
          <div
            key={doc.src}
            ref={(el) => {
              pageRefs.current[idx] = el;
            }}
            className="relative scroll-mt-4 max-w-[700px] mx-auto rounded-2xl bg-white border-[2px] border-[#090B10] p-3 sm:p-4 shadow-[6px_6px_0px_#090B10]"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 px-1">
              <span
                className="text-sm sm:text-base font-bold text-[#090B10]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {doc.title}
              </span>
              <span
                className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-blue-50 border border-[#090B10]/30 text-[11px] font-bold text-[#1D4ED8]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                Page {idx + 1} of {total}
              </span>
            </div>

            <div className="relative overflow-x-auto pb-1">
              <PdfPageCanvas src={doc.src} alt={doc.title} zoomPct={zoomPct} />
              {/* Protective invisible shield blocking drag/context actions */}
              <div
                aria-hidden="true"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
                className="absolute inset-0 z-10"
              />
            </div>

            <p
              className="mt-2.5 text-center text-xs text-slate-500 font-bold"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              {doc.meta}
            </p>
          </div>
        ))}
      </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const EducationShowcase = ({ showcaseKey, originRect, onClose }) => {
  const config = showcaseKey ? SHOWCASE_CONFIGS[showcaseKey] : null;
  if (!config) return null;

  return (
    <ComicClipShowcase
      key={showcaseKey}
      isOpen={Boolean(showcaseKey)}
      originRect={originRect}
      onClose={onClose}
      tagLabel={config.tagLabel}
      title={config.title}
      subtitle={config.subtitle}
      toolbarBadge={
        config.badgeText ? (
          <span
            className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-white border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-xs font-bold text-[#1D4ED8]"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            {config.badgeText}
          </span>
        ) : null
      }
    >
      <div className="space-y-10">
        {/* Campus / School Photo Frame with Compact Clean Framing & Animated 2D Ink Outline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="relative max-w-3xl mx-auto rounded-[28px] border-[2.5px] border-[#090B10] bg-white p-2.5 sm:p-4 shadow-[10px_10px_0px_#090B10]"
        >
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

          <div className="relative rounded-[20px] overflow-hidden border-[2px] border-[#090B10] bg-slate-900">
            {/* Soft Blurred Backplate so Full-Frame Uncropped Photos Fit Seamlessly */}
            <img
              src={config.photoSrc}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-45 select-none"
            />
            <img
              src={config.photoSrc}
              alt={config.photoAlt}
              className="relative z-10 w-full h-auto max-h-[300px] sm:max-h-[400px] mx-auto object-contain block"
            />
            <div
              className="relative sm:absolute sm:bottom-3 sm:left-3 z-20 m-3 sm:m-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] text-xs sm:text-sm font-bold text-[#090B10]"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              <FiMapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
              <span>{config.photoCaption}</span>
            </div>
          </div>
        </motion.div>

        {/* Handwritten Ruled Notebook Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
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
                {config.noteBadge}
              </span>
              <span
                className="text-xs font-bold text-[#1D4ED8]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {config.noteMeta}
              </span>
            </div>

            <h3
              className="text-2xl sm:text-3xl font-bold text-[#090B10] mb-4"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              {config.handwrittenNoteTitle}
            </h3>

            <div className="space-y-3.5">
              {config.handwrittenParagraphs.map((para) => (
                <p
                  key={para}
                  className="text-base sm:text-[18px] text-slate-800 leading-[35px]"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Continuous Canvas PDF-Format View-Only Reader (HIT Sem 1–5, Class XII & Class X) */}
        {config.documents && (
          <ViewOnlyPdfViewer
            pdfTitle={config.pdfTitle}
            viewButtonText={config.viewButtonText}
            hideButtonText={config.hideButtonText}
            documents={config.documents}
          />
        )}

        {/* Animated Board Score Dial (Class XII & Class X) */}
        {config.scoreValue && (
          <ScoreProgressDial
            scoreValue={config.scoreValue}
            scoreNumeric={config.scoreNumeric}
            boardLabel={config.boardLabel}
            streamLabel={config.streamLabel}
          />
        )}

        {/* Quick Comic Metric Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {config.stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18 + idx * 0.08 }}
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

        {/* 2D Academic Highlights Grid */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span
              className="px-3.5 py-1 rounded-full bg-[#090B10] text-white text-xs font-bold tracking-wider uppercase"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              {config.highlightsHeading}
            </span>
            <div className="h-[2px] flex-1 bg-[#090B10]/15" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {config.highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.24 + idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="rounded-[22px] border-[2px] border-[#090B10] bg-white p-5 sm:p-6 shadow-[6px_6px_0px_#090B10] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border border-[#090B10] text-[11px] font-bold tracking-wider uppercase ${item.badgeColor}`}
                        style={{ fontFamily: "'Kalam', cursive" }}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {item.tag}
                      </span>
                      <span
                        className="text-xs font-bold text-slate-400"
                        style={{ fontFamily: "'Kalam', cursive" }}
                      >
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h4
                      className="text-xl font-bold text-[#090B10] mb-2"
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      {item.title}
                    </h4>
                    <p
                      className="text-sm sm:text-[15px] text-slate-700 leading-relaxed"
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </ComicClipShowcase>
  );
};

export default EducationShowcase;
