import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  FiUser,
  FiCode,
  FiLayers,
  FiActivity,
  FiX,
  FiArrowUpRight,
  FiCopy,
  FiCheck,
  FiExternalLink,
} from 'react-icons/fi';
import { playHoverSound, playWhooshSound, playClickSound } from '../utils/soundFx';

const COMMANDS = [
  {
    id: 'whoami',
    label: 'whoami',
    title: 'Developer Identity',
    cmdText: '~/sayantan.dev $ whoami --verbose',
    desc: 'Developer identity, CS engineering foundation, and core AI architecture focus.',
    icon: FiUser,
    borderGradient: 'linear-gradient(135deg, #DC2626 0%, #090B10 100%)',
    glowGradient: 'linear-gradient(135deg, rgba(220,38,38,0.35), rgba(9,11,16,0.22))',
    accentText: 'text-[#DC2626]',
    pillBg: 'bg-red-50 text-[#DC2626] border-[#090B10]/60',
    copyPayload:
      'Sayantan Maji | Full-Stack Developer & Certified AI Builder | B.Tech CSE (7.28 CGPA) @ HIT Haldia | Haldia, West Bengal, India',
  },
  {
    id: 'skills',
    label: 'skills',
    title: 'Production Stack',
    cmdText: '~/sayantan.dev $ skills --list --all',
    desc: 'Query production frameworks, languages, API pipelines, and database systems.',
    icon: FiCode,
    borderGradient: 'linear-gradient(135deg, #1D4ED8 0%, #090B10 100%)',
    glowGradient: 'linear-gradient(135deg, rgba(29,78,216,0.35), rgba(9,11,16,0.22))',
    accentText: 'text-[#1D4ED8]',
    pillBg: 'bg-blue-50 text-[#1D4ED8] border-[#090B10]/60',
    copyPayload:
      'Languages: Python, Java, C++, JS (ES6+) | Frontend: React.js, Tailwind CSS, Vite | Backend: Node.js, Express.js, REST, JWT | DB: MongoDB, PostgreSQL, Supabase | AI: Groq, Llama 4 Vision, Gemini, OCR, Cloud TTS',
  },
  {
    id: 'projects',
    label: 'projects',
    title: 'Shipped Systems',
    cmdText: '~/sayantan.dev $ projects --featured',
    desc: 'Inspect flagship platforms built end-to-end from UI craft to cloud deployment.',
    icon: FiLayers,
    borderGradient: 'linear-gradient(135deg, #090B10 0%, #DC2626 100%)',
    glowGradient: 'linear-gradient(135deg, rgba(9,11,16,0.3), rgba(220,38,38,0.32))',
    accentText: 'text-[#DC2626]',
    pillBg: 'bg-red-50 text-[#DC2626] border-[#090B10]/60',
    copyPayload:
      '1. LabIntel (labintelorg.vercel.app) | 2. INDICA AI Voice (ai-indic-voice-assistent.vercel.app) | 3. ApnaBite (apna-bite.vercel.app) | 4. SeedMart (seed-mart-one.vercel.app) | 5. Online Book Store (bookstore-iota-three.vercel.app)',
  },
  {
    id: 'status',
    label: 'status',
    title: 'Live Telemetry',
    cmdText: '~/sayantan.dev $ systemctl status engineer',
    desc: 'Check live engineering availability, certifications, and workspace telemetry.',
    icon: FiActivity,
    borderGradient: 'linear-gradient(135deg, #1D4ED8 0%, #DC2626 100%)',
    glowGradient: 'linear-gradient(135deg, rgba(29,78,216,0.35), rgba(220,38,38,0.35))',
    accentText: 'text-[#1D4ED8]',
    pillBg: 'bg-blue-50 text-[#1D4ED8] border-[#090B10]/60',
    copyPayload:
      'Status: Open to SDE / Full-Stack / AI Roles | CGPA: 7.28/10 | Certs: Certified AI Builder L2 (CERT-9IB1WQ-TDMUYV), C-DAC Cluster 2',
  },
];

const Terminal = () => {
  const termPicRef = useRef(null);
  const { scrollYProgress: termScrollProgress } = useScroll({
    target: termPicRef,
    offset: ['start 96%', 'start 42%'],
  });
  const smoothTermScroll = useSpring(termScrollProgress, { stiffness: 120, damping: 24, mass: 0.35 });
  const termPicY = useTransform(smoothTermScroll, [0, 1], [30, 0]);
  const termPicScale = useTransform(smoothTermScroll, [0, 1], [0.9, 1]);
  const termPicRotate = useTransform(smoothTermScroll, [0, 1], [1.6, 0]);
  const termPicOpacity = useTransform(smoothTermScroll, [0, 0.35, 1], [0.15, 0.9, 1]);

  const [activeCmd, setActiveCmd] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCommandClick = (id) => {
    setCopied(false);
    if (activeCmd === id) {
      setActiveCmd(null);
      playClickSound();
      return;
    }
    setActiveCmd(id);
    playWhooshSound();
  };

  const activeMeta = COMMANDS.find((c) => c.id === activeCmd) || null;

  const handleCopyOutput = () => {
    if (!activeMeta) return;
    navigator.clipboard?.writeText(activeMeta.copyPayload);
    playClickSound();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const renderInlineDetails = (cmdId) => {
    if (cmdId === 'whoami') {
      return (
        <div className="space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-200/80">
            <div>
              <h4 className="text-2xl font-extrabold text-slate-950 tracking-tight" style={{ fontFamily: 'Inter Tight, sans-serif' }}>
                Sayantan Maji
              </h4>
              <p className="text-sm font-medium text-slate-600 mt-0.5">
                Full-Stack MERN Developer &amp; Certified AI Builder
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Open to SDE / AI Roles
            </span>
          </div>

          <div className="divide-y divide-slate-200/75">
            {[
              { k: 'Degree', v: 'B.Tech — Computer Science & Engineering' },
              { k: 'Institution', v: 'Haldia Institute of Technology (2023–2027)' },
              { k: 'Cumulative GPA', v: '7.28 / 10 CGPA' },
              { k: 'Location', v: 'Haldia, West Bengal, India' },
              { k: 'Languages', v: 'English, Hindi, Bengali' },
              { k: 'Contact Email', v: 'sayantanmaji2005@gmail.com' },
            ].map((row) => (
              <div key={row.k} className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-sm">
                <span className="font-mono text-xs text-slate-500">{row.k}</span>
                <span className="font-semibold text-slate-900">{row.v}</span>
              </div>
            ))}
          </div>

          <p className="text-xs font-mono text-slate-600 pt-1">
            <strong className="text-slate-900">Focus:</strong> AI Agent Workflows · Scalable MERN Systems · Multi-Tenant PostgreSQL RLS · REST APIs
          </p>
        </div>
      );
    }

    if (cmdId === 'skills') {
      const skillGroups = [
        {
          code: '01 / Languages',
          items: 'JavaScript (ES6+), Python, Java, C / C++',
        },
        {
          code: '02 / Frontend',
          items: 'React.js, Tailwind CSS, Vite, HTML5, CSS3, Framer Motion',
        },
        {
          code: '03 / Backend & APIs',
          items: 'Node.js, Express.js, RESTful APIs, JWT Auth, Twilio SMS OTP',
        },
        {
          code: '04 / Data & AI',
          items: 'MongoDB, PostgreSQL, Supabase (RLS), Groq AI, Llama 4 Vision, Gemini OCR & TTS',
        },
      ];

      return (
        <div className="divide-y divide-slate-200/80">
          {skillGroups.map((grp) => (
            <div key={grp.code} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6">
              <span className="w-36 shrink-0 text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                {grp.code}
              </span>
              <p className="text-sm sm:text-[15px] font-semibold text-slate-900 leading-relaxed">
                {grp.items}
              </p>
            </div>
          ))}
        </div>
      );
    }

    if (cmdId === 'projects') {
      const projRows = [
        {
          name: 'LabIntel – AI Lab Report Manager',
          desc: 'Multi-tenant diagnostic SaaS with Llama 4 Vision OCR, 9-section summaries & Hinglish voice narration.',
          stack: 'React · Node · Groq · Supabase · Twilio',
          url: 'https://labintelorg.vercel.app/lab/secondlab/login',
        },
        {
          name: 'INDICA: The AI Indic Voice Assistant',
          desc: 'Native Indic acoustic reasoning voice AI with live multi-engine evidence retrieval & document analysis.',
          stack: 'React · Indic Voice AI · Multi-Engine Search · Document RAG',
          url: 'https://ai-indic-voice-assistent.vercel.app/',
        },
        {
          name: 'ApnaBite',
          desc: 'Hyperlocal food ordering & delivery platform engineered for fast 1-tap ordering in Tier-2/3 towns.',
          stack: 'React · Node.js · Express · MongoDB',
          url: 'https://apna-bite.vercel.app/',
        },
        {
          name: 'SeedMart',
          desc: 'Agro-commerce seed marketplace with seasonal Kharif/Rabi catalogs and bulk tiered pricing.',
          stack: 'React · Node.js · Express · MongoDB',
          url: 'https://seed-mart-one.vercel.app/',
        },
        {
          name: 'Online Book Store',
          desc: 'Full-featured MERN bookstore with cart workflows, JWT auth, and admin inventory console.',
          stack: 'React · Node.js · Express · MongoDB',
          url: 'https://bookstore-iota-three.vercel.app',
        },
      ];

      return (
        <div className="divide-y divide-slate-200/80">
          {projRows.map((p) => (
            <div key={p.name} className="py-3.5 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h5
                  className="text-base sm:text-lg font-bold text-[#090B10] leading-snug"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {p.name}
                </h5>
                <p
                  className="text-sm sm:text-[15px] text-slate-700 mt-0.5 leading-relaxed"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {p.desc}
                </p>
                <span className="inline-block mt-1 text-[11px] font-mono font-bold text-[#1D4ED8]">
                  {p.stack}
                </span>
              </div>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-[#DC2626] hover:text-[#1D4ED8] transition-colors pt-0.5"
                style={{ fontFamily: "'Kalam', cursive" }}
                title={`Open ${p.name}`}
              >
                <span>Live</span>
                <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-slate-200/80">
          {[
            { label: 'Availability', val: 'Active', sub: 'SDE / AI Roles', dot: true },
            { label: 'B.Tech CGPA', val: '7.28', sub: 'Scale of 10.0' },
            { label: 'Internships', val: '02', sub: 'AI4E & C-DAC' },
            { label: 'Production', val: '05+', sub: 'Shipped Systems' },
          ].map((stat) => (
            <div key={stat.label}>
              <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-slate-500 block">
                {stat.label}
              </span>
              <span
                className="text-2xl font-bold tracking-tight text-[#090B10] mt-0.5 flex items-center gap-2"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {stat.dot && <span className="w-2 h-2 rounded-full bg-[#DC2626] shrink-0" />}
                {stat.val}
              </span>
              <span
                className="text-xs font-semibold text-slate-600 block"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {stat.sub}
              </span>
            </div>
          ))}
        </div>

        <div className="divide-y divide-slate-200/75 text-sm">
          <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
            <span className="text-xs text-slate-500 font-mono">AI Credential</span>
            <span className="font-semibold text-slate-900 font-mono text-xs sm:text-sm">Certified AI Builder L2 (CERT-9IB1WQ-TDMUYV)</span>
          </div>
          <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
            <span className="text-xs text-slate-500 font-mono">MERN &amp; Java</span>
            <span className="font-semibold text-slate-900 font-mono text-xs sm:text-sm">C-DAC Kolkata (TRACK R&amp;D Program)</span>
          </div>
          <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
            <span className="text-xs text-slate-500 font-mono">Coordinates</span>
            <span className="font-semibold text-slate-900 font-mono text-xs sm:text-sm">Haldia, West Bengal, India</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="terminal" className="py-20 relative z-10 w-full overflow-hidden">
      {/* ── INTERACTIVE SHELL SPIDER-MAN HAMMOCK BACKGROUND + 2D WEBS ── */}
      <div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-white"
        style={{ transform: 'translateZ(0)' }}
      >
        <img
          src="/terminal-spidey-bg.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-[50%_52%] scale-[1.06] opacity-[0.42] sm:opacity-[0.46] saturate-[0.92] brightness-[1.04] contrast-[0.98] select-none"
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
              'radial-gradient(ellipse at 50% 62%, rgba(255, 255, 255, 0.52) 0%, rgba(255, 255, 255, 0.16) 55%, transparent 82%)',
          }}
        />

        {/* Subtle Top-Left 2D Spider-Web SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 280"
          className="hidden sm:block absolute top-0 -left-4 w-52 md:w-64 h-52 md:h-64 opacity-[0.15] text-[#090B10]"
          fill="none"
        >
          <path d="M0 0 L200 260 M0 0 L245 180 M0 0 L270 95 M0 0 L100 275 M0 0 L270 30" stroke="currentColor" strokeWidth="1.5" />
          <path d="M58 0 Q56 50 90 80 Q128 64 148 32" stroke="#1D4ED8" strokeWidth="1.5" />
          <path d="M124 0 Q116 98 172 148 Q218 122 242 68" stroke="#DC2626" strokeWidth="1.5" />
        </svg>

        {/* Subtle Bottom-Right 2D Spider-Web SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 280"
          className="hidden sm:block absolute -bottom-4 -right-4 w-52 md:w-64 h-52 md:h-64 opacity-[0.15] text-[#090B10]"
          fill="none"
        >
          <path d="M280 280 L80 15 M280 280 L30 90 M280 280 L5 180 M280 280 L175 5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M280 212 Q226 210 198 175 Q210 138 246 120" stroke="#DC2626" strokeWidth="1.5" />
          <path d="M280 144 Q190 142 145 94 Q166 48 216 22" stroke="#1D4ED8" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Header Row: Left Typography + Compact Scroll-Animated Shell Illustration on Right */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1.0] }}
          className="text-left lg:max-w-xl"
        >
          <span className="section-label">07 // Interactive Shell</span>
          <h3
            className="text-4xl sm:text-5xl md:text-6xl font-bold mt-3 mb-4 tracking-tight text-[#090B10]"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            <span className="text-gradient">Interactive</span>
            <span> Shell</span>
          </h3>
          <p
            className="text-base sm:text-[19px] leading-relaxed text-slate-700 font-normal"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            Query Sayantan&apos;s developer profiles, technologies practiced, and career updates using the shell simulator below.
          </p>
        </motion.div>

        {/* Compact Open-Canvas Linux Shell Character */}
        <div
          ref={termPicRef}
          className="relative flex items-end justify-center lg:justify-end shrink-0"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-44 rounded-full opacity-75"
            style={{
              background: 'radial-gradient(circle, rgba(14, 165, 233, 0.1) 0%, rgba(16, 185, 129, 0.06) 50%, transparent 72%)',
            }}
          />
          <motion.img
            src="/terminal-sayantan.png"
            alt="Sayantan Maji — Interactive Shell"
            style={{
              y: termPicY,
              scale: termPicScale,
              rotate: termPicRotate,
              opacity: termPicOpacity,
              transformOrigin: 'bottom center',
              willChange: 'transform, opacity',
            }}
            className="relative z-10 w-full max-w-[270px] sm:max-w-[320px] lg:max-w-[345px] h-auto object-contain drop-shadow-[0_14px_24px_rgba(15,23,42,0.12)]"
          />
        </div>
      </div>

      {/* Interactive Cards -> Shift smoothly to Left when active, Plain Typographic Details on Right Open Canvas */}
      <div
        className={`relative z-10 ${
          activeMeta ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start' : ''
        }`}
      >
        {/* Cards Grid (4-across centered initially, compacts to 2x2 on left when a card is active) */}
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 170, damping: 22 }}
          className={
            activeMeta
              ? 'lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4'
              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6'
          }
        >
          {COMMANDS.map((cmd, i) => {
            const Icon = cmd.icon;
            const isSelected = activeCmd === cmd.id;
            return (
              <motion.button
                layout
                key={cmd.id}
                type="button"
                initial={{ opacity: 0, scale: 0.92, y: 26 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  layout: { type: 'spring', stiffness: 170, damping: 22 },
                  duration: 0.45,
                  delay: i * 0.06,
                }}
                onClick={() => handleCommandClick(cmd.id)}
                onMouseEnter={playHoverSound}
                className="group relative text-left rounded-[28px] p-[4px] cursor-pointer focus:outline-none"
                style={{ background: cmd.borderGradient }}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-2 rounded-[34px] blur-xl transition-opacity duration-300 -z-10 ${
                    isSelected ? 'opacity-85' : 'opacity-45 group-hover:opacity-80'
                  }`}
                  style={{ background: cmd.glowGradient }}
                />

                <div
                  className={`relative h-full rounded-[24px] bg-white/95 flex flex-col justify-between transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] ${
                    activeMeta ? 'min-h-[162px] p-5' : 'min-h-[218px] sm:min-h-[238px] p-6 sm:p-7'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="text-slate-900 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="w-6 h-6" />
                    </div>
                    <FiArrowUpRight
                      className={`w-4 h-4 ${cmd.accentText} transition-all duration-300 ${
                        isSelected
                          ? 'opacity-100 translate-x-0 translate-y-0 rotate-45'
                          : 'opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0'
                      }`}
                    />
                  </div>

                  <div className={activeMeta ? 'mt-5' : 'mt-10'}>
                    <h4
                      className="text-xl sm:text-2xl font-bold text-[#090B10] tracking-tight mb-1.5"
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      {cmd.label}
                    </h4>
                    <p
                      className="text-sm leading-relaxed text-slate-700 font-normal"
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      {cmd.desc}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Right Open-Canvas Normal Page Details (NO Box, NO Popup Overlay) */}
        <AnimatePresence mode="wait">
          {activeMeta && (
            <motion.div
              key={activeMeta.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 pt-1"
            >
              {/* Clean Monospace Prompt Line + Copy & Close actions directly on page */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-5 border-b border-slate-300/80">
                <span className="text-xs sm:text-sm font-mono font-bold text-slate-800">
                  <span className="text-blue-600 mr-1.5">$</span>
                  {activeMeta.cmdText.replace('~/sayantan.dev $ ', '')}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyOutput}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-600 hover:text-slate-950 transition-colors cursor-pointer"
                  >
                    {copied ? <FiCheck className="w-3.5 h-3.5 text-emerald-600" /> : <FiCopy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound();
                      setActiveCmd(null);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-slate-500 hover:text-slate-950 transition-colors cursor-pointer"
                  >
                    <FiX className="w-3.5 h-3.5" />
                    <span>Close</span>
                  </button>
                </div>
              </div>

              {renderInlineDetails(activeMeta.id)}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      </div>
    </section>
  );
};

export default Terminal;
