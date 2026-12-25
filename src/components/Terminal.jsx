import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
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
  FiTerminal,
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
    borderGradient: 'linear-gradient(135deg, #f43f5e 0%, #fb7185 48%, #f59e0b 100%)',
    glowGradient: 'linear-gradient(135deg, rgba(244,63,94,0.45), rgba(245,158,11,0.45))',
    accentText: 'text-rose-600',
    pillBg: 'bg-rose-50 text-rose-700 border-rose-200',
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
    borderGradient: 'linear-gradient(135deg, #93c5fd 0%, #38bdf8 50%, #06b6d4 100%)',
    glowGradient: 'linear-gradient(135deg, rgba(56,189,248,0.48), rgba(6,182,212,0.45))',
    accentText: 'text-sky-600',
    pillBg: 'bg-sky-50 text-sky-700 border-sky-200',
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
    borderGradient: 'linear-gradient(135deg, #6366f1 0%, #a855f7 52%, #ec4899 100%)',
    glowGradient: 'linear-gradient(135deg, rgba(99,102,241,0.45), rgba(236,72,153,0.45))',
    accentText: 'text-violet-600',
    pillBg: 'bg-violet-50 text-violet-700 border-violet-200',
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
    borderGradient: 'linear-gradient(135deg, #10b981 0%, #2dd4bf 50%, #0ea5e9 100%)',
    glowGradient: 'linear-gradient(135deg, rgba(16,185,129,0.42), rgba(14,165,233,0.42))',
    accentText: 'text-emerald-600',
    pillBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    copyPayload:
      'Status: Open to SDE / Full-Stack / AI Roles | CGPA: 7.28/10 | Certs: Certified AI Builder L2 (CERT-9IB1WQ-TDMUYV), C-DAC Cluster 2',
  },
];

const Terminal = () => {
  const [activeCmd, setActiveCmd] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setActiveCmd(null), 260);
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalTouchAction = document.body.style.touchAction;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.touchAction = originalTouchAction;
    };
  }, [isModalOpen]);

  const handleCommandClick = (id) => {
    setActiveCmd(id);
    setCopied(false);
    setIsModalOpen(true);
    playWhooshSound();
  };

  const activeMeta = COMMANDS.find((c) => c.id === activeCmd) || COMMANDS[0];

  const handleCopyOutput = () => {
    if (!activeMeta) return;
    navigator.clipboard?.writeText(activeMeta.copyPayload);
    playClickSound();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const renderModalContent = (cmdId) => {
    if (cmdId === 'whoami') {
      return (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-50/80 via-white to-amber-50/60 border border-rose-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="text-lg font-extrabold text-slate-950" style={{ fontFamily: 'Inter Tight, sans-serif' }}>
                Sayantan Maji
              </h4>
              <p className="text-xs font-semibold text-rose-700 mt-0.5">
                Full-Stack Developer &amp; Certified AI Builder
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-mono font-bold self-start sm:self-center">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Open to Opportunities
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {[
              { k: 'Degree', v: 'B.Tech — Computer Science & Engineering' },
              { k: 'Institution', v: 'Haldia Institute of Technology (2023–2027)' },
              { k: 'CGPA Score', v: '7.28 / 10 CGPA' },
              { k: 'Location', v: 'Haldia, West Bengal, India' },
              { k: 'Languages', v: 'English, Hindi, Bengali' },
              { k: 'Email', v: 'sayantanmaji2005@gmail.com' },
            ].map((row) => (
              <div key={row.k} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                  {row.k}
                </span>
                <span className="text-xs font-semibold text-slate-900 mt-0.5 block">
                  {row.v}
                </span>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-2">
              Core Engineering Focus
            </span>
            <div className="flex flex-wrap gap-1.5">
              {['AI Agent Workflows', 'Scalable MERN Systems', 'Multi-Tenant PostgreSQL RLS', 'REST API Architectures'].map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-mono font-semibold text-slate-800">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (cmdId === 'skills') {
      const skillGroups = [
        {
          title: 'Core Languages',
          accent: 'text-sky-700 bg-sky-50 border-sky-200',
          items: ['JavaScript (ES6+)', 'Python', 'Java', 'C / C++'],
        },
        {
          title: 'Frontend Architecture',
          accent: 'text-blue-700 bg-blue-50 border-blue-200',
          items: ['React.js', 'Tailwind CSS', 'Vite', 'HTML5 / CSS3', 'Framer Motion'],
        },
        {
          title: 'Backend & APIs',
          accent: 'text-indigo-700 bg-indigo-50 border-indigo-200',
          items: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Auth', 'Twilio SMS OTP'],
        },
        {
          title: 'Databases & AI',
          accent: 'text-teal-700 bg-teal-50 border-teal-200',
          items: ['MongoDB', 'PostgreSQL', 'Supabase (RLS)', 'Groq AI · Llama 4 Vision', 'Gemini OCR & TTS'],
        },
      ];

      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {skillGroups.map((grp) => (
            <div key={grp.title} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
              <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${grp.accent}`}>
                {grp.title}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {grp.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-lg bg-white border border-slate-200/90 text-[11px] font-semibold text-slate-800 shadow-2xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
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
        <div className="space-y-2.5">
          {projRows.map((p) => (
            <div
              key={p.name}
              className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-violet-300 transition-colors flex items-start justify-between gap-3"
            >
              <div className="min-w-0">
                <h5 className="text-xs sm:text-sm font-bold text-slate-950 leading-snug">{p.name}</h5>
                <p className="text-[11.5px] text-slate-600 mt-1 leading-relaxed">{p.desc}</p>
                <span className="inline-block mt-1.5 text-[10px] font-mono font-semibold text-violet-700">
                  {p.stack}
                </span>
              </div>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-violet-700 hover:border-violet-300 transition-colors shadow-2xs"
                title={`Open ${p.name}`}
              >
                <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { label: 'Availability', val: 'Active', sub: 'SDE / AI', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
            { label: 'B.Tech CGPA', val: '7.28', sub: 'Out of 10', color: 'text-blue-700 bg-blue-50 border-blue-200' },
            { label: 'Internships', val: '02', sub: 'AI4E & CDAC', color: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
            { label: 'Live Builds', val: '05+', sub: 'Production', color: 'text-amber-700 bg-amber-50 border-amber-200' },
          ].map((stat) => (
            <div key={stat.label} className={`p-3 rounded-2xl border ${stat.color}`}>
              <span className="text-[10px] font-mono font-bold uppercase block opacity-80">{stat.label}</span>
              <span className="text-xl font-black block mt-0.5">{stat.val}</span>
              <span className="text-[10px] font-medium block opacity-85">{stat.sub}</span>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
          <div className="flex items-center justify-between border-b border-slate-200/70 pb-2">
            <span className="text-slate-500 font-mono">AI Credential</span>
            <span className="font-bold text-slate-900 font-mono">Certified AI Builder L2 (CERT-9IB1WQ-TDMUYV)</span>
          </div>
          <div className="flex items-center justify-between border-b border-slate-200/70 pb-2">
            <span className="text-slate-500 font-mono">MERN &amp; Java</span>
            <span className="font-bold text-slate-900 font-mono">C-DAC Kolkata (TRACK R&amp;D Program)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-500 font-mono">Coordinates</span>
            <span className="font-bold text-slate-900 font-mono">Haldia, West Bengal, India</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="terminal" className="py-20 relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1.0] }}
        className="text-left mb-12"
      >
        <span className="section-label">07 // Interactive Shell</span>
        <h3
          className="text-4xl sm:text-5xl md:text-6xl font-black mt-3 mb-4 tracking-tight text-slate-900"
          style={{ fontFamily: 'Syne, Outfit, sans-serif' }}
        >
          <span className="text-gradient">Interactive</span>
          <span> Shell</span>
        </h3>
        <p className="text-base sm:text-lg max-w-xl leading-relaxed text-slate-600 font-medium">
          Query Sayantan&apos;s developer profiles, technologies practiced, and career updates using the shell simulator below.
        </p>
      </motion.div>

      {/* Luminous Gradient-Bordered Light Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 relative z-10">
        {COMMANDS.map((cmd, i) => {
          const Icon = cmd.icon;
          return (
            <motion.button
              key={cmd.id}
              type="button"
              initial={{ opacity: 0, scale: 0.92, y: 26 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.45,
                delay: i * 0.08,
                type: 'spring',
                stiffness: 150,
                damping: 16,
              }}
              onClick={() => handleCommandClick(cmd.id)}
              onMouseEnter={playHoverSound}
              className="group relative text-left rounded-[28px] p-[4px] cursor-pointer focus:outline-none"
              style={{ background: cmd.borderGradient }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-[34px] blur-xl opacity-45 group-hover:opacity-80 transition-opacity duration-300 -z-10"
                style={{ background: cmd.glowGradient }}
              />

              <div className="relative h-full min-h-[218px] sm:min-h-[238px] rounded-[24px] bg-white/95 p-6 sm:p-7 flex flex-col justify-between transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                <div className="flex items-start justify-between">
                  <div className="text-slate-900 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-6 h-6" />
                  </div>
                  <FiArrowUpRight
                    className={`w-4 h-4 ${cmd.accentText} opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300`}
                  />
                </div>

                <div className="mt-10">
                  <h4
                    className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight mb-2"
                    style={{ fontFamily: 'Inter Tight, Plus Jakarta Sans, sans-serif' }}
                  >
                    {cmd.label}
                  </h4>
                  <p className="text-[13px] leading-relaxed text-slate-500 font-normal">
                    {cmd.desc}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* ── MODERN RAYCAST / STUDIO INSPECTOR MODAL ── */}
      {createPortal(
        <AnimatePresence>
          {isModalOpen && activeMeta && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6 overflow-hidden"
            >
              <div
                className="fixed inset-0 bg-slate-900/50 backdrop-blur-md cursor-pointer"
                onClick={closeModal}
              />

              {/* Outer Luminous Gradient Border Wrapper */}
              <motion.div
                initial={{ scale: 0.94, opacity: 0, y: 18 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 18 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-2xl rounded-[28px] p-[3px] shadow-[0_32px_90px_rgba(15,23,42,0.28)] z-10"
                style={{ background: activeMeta.borderGradient }}
              >
                <div className="w-full rounded-[25px] bg-white overflow-hidden flex flex-col max-h-[84vh]">
                  {/* Modern Spotlight Header */}
                  <div className="px-4 sm:px-6 py-4 border-b border-slate-200/80 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${activeMeta.pillBg}`}>
                        <activeMeta.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4
                            className="text-sm sm:text-base font-extrabold text-slate-950 tracking-tight"
                            style={{ fontFamily: 'Inter Tight, Plus Jakarta Sans, sans-serif' }}
                          >
                            {activeMeta.title}
                          </h4>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-700">
                            ./{activeMeta.label}
                          </span>
                        </div>
                        <p className="text-[11px] font-mono text-slate-500 mt-0.5 hidden sm:block">
                          {activeMeta.cmdText}
                        </p>
                      </div>
                    </div>

                    {/* Right Utility Actions */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyOutput}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 shadow-2xs transition-colors cursor-pointer"
                      >
                        {copied ? <FiCheck className="w-3.5 h-3.5 text-emerald-600" /> : <FiCopy className="w-3.5 h-3.5" />}
                        <span className="hidden xs:inline">{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={closeModal}
                        aria-label="Close command inspector"
                        className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <FiX className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Quick Command Switcher Tabs */}
                  <div className="px-4 sm:px-6 py-2.5 bg-white border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                    {COMMANDS.map((cmd) => {
                      const active = cmd.id === activeMeta.id;
                      const CmdIcon = cmd.icon;
                      return (
                        <button
                          key={cmd.id}
                          type="button"
                          onClick={() => {
                            playClickSound();
                            setCopied(false);
                            setActiveCmd(cmd.id);
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shrink-0 ${
                            active
                              ? 'bg-slate-900 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-600 hover:text-slate-950 hover:bg-slate-200/70'
                          }`}
                        >
                          <CmdIcon className="w-3.5 h-3.5" />
                          <span>{cmd.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Structured Light Content Area */}
                  <div className="p-4 sm:p-6 overflow-y-auto custom-scrollbar flex-grow bg-white">
                    {renderModalContent(activeMeta.id)}
                  </div>

                  {/* Clean Command Bar Footer */}
                  <div className="px-4 sm:px-6 py-3 border-t border-slate-200/80 bg-[#F8FAFC] flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span className="inline-flex items-center gap-2 font-semibold text-slate-700">
                      <FiTerminal className="w-3.5 h-3.5 text-blue-600" />
                      <span>guest@sayantan.dev:~$</span>
                    </span>
                    <span>Switch tabs above · Esc to close</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};

export default Terminal;
