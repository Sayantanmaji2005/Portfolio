import { FiGithub, FiLinkedin, FiMail, FiArrowUp, FiArrowUpRight, FiMapPin, FiDownload } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { playClickSound, playHoverSound } from '../utils/soundFx';

const Footer = () => {
  const socialLinks = [
    {
      name: 'GitHub',
      icon: FiGithub,
      url: 'https://github.com/Sayantanmaji2005',
    },
    {
      name: 'LinkedIn',
      icon: FiLinkedin,
      url: 'https://www.linkedin.com/in/sayantan-maji-576914311',
    },
    {
      name: 'Email',
      icon: FiMail,
      url: 'mailto:sayantanmaji2005@gmail.com',
    },
  ];

  const portfolioLinks = [
    { label: 'About Me', id: 'about' },
    { label: 'Technical Skills', id: 'skills' },
    { label: 'Work Experience', id: 'experience' },
    { label: 'Education & Certs', id: 'education' },
    { label: 'Projects Archive', id: 'projects' },
  ];

  const flagshipBuilds = [
    { label: 'LabIntel – AI LIMS', url: 'https://labintelorg.vercel.app/lab/secondlab/login' },
    { label: 'INDICA – Indic Voice AI', url: 'https://ai-indic-voice-assistent.vercel.app/' },
    { label: 'ApnaBite Platform', url: 'https://apna-bite.vercel.app/' },
    { label: 'SeedMart Marketplace', url: 'https://seed-mart-one.vercel.app/' },
    { label: 'Online Book Store', url: 'https://bookstore-iota-three.vercel.app' },
  ];

  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    playClickSound();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-44 sm:pt-60 md:pt-72 pb-8 sm:pb-10 text-slate-900">
      <div className="relative">
        {/* Character Standing Behind & Gripping Top Edge of Footer Card (No Legs Below) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full z-20 w-[260px] sm:w-[360px] md:w-[420px]"
          style={{ transformOrigin: 'bottom center', willChange: 'transform, opacity' }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-8 bottom-6 top-8 rounded-full opacity-75"
            style={{
              background: 'radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, transparent 72%)',
            }}
          />
          <img
            src="/footer-sayantan.png"
            alt="Sayantan Maji holding portfolio footer"
            className="relative w-full h-auto block translate-y-[6.4%] drop-shadow-[0_12px_22px_rgba(15,23,42,0.1)]"
          />
        </motion.div>

        {/* Crisp Rounded Bordered White Footer Card */}
        <div className="relative z-10 rounded-[24px] sm:rounded-[28px] bg-white border-2 border-slate-900/90 shadow-[0_18px_45px_-16px_rgba(15,23,42,0.14)] px-5 sm:px-9 lg:px-11 pt-9 sm:pt-11 pb-7 sm:pb-9">
        {/* Top Brand Signature + Socials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200/80">
          {/* Left Column: Calligraphic Signature Name + Summary (5 Cols) */}
          <div className="lg:col-span-5 space-y-5">
            <button
              type="button"
              onClick={scrollToTop}
              className="text-left focus:outline-none cursor-pointer group block"
              aria-label="Scroll to top"
            >
              <span
                className="text-5xl sm:text-6xl font-bold leading-none inline-block text-[#050505] overflow-visible pr-3 group-hover:opacity-80 transition-opacity"
                style={{
                  fontFamily: "'Great Vibes', 'Pinyon Script', cursive",
                  WebkitTextStroke: '0.45px #050505',
                }}
              >
                Sayantan Maji
              </span>
            </button>

            <p className="text-sm leading-relaxed text-slate-600 max-w-md font-medium">
              Full-Stack MERN Developer &amp; Certified AI Builder engineering scalable web platforms, diagnostic SaaS systems, and human-centered interfaces.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                Open for SDE &amp; AI Roles
              </span>

              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 font-medium">
                <FiMapPin className="w-3.5 h-3.5 text-rose-500" />
                Haldia, West Bengal, IN
              </span>
            </div>
          </div>

          {/* Right Columns: Structured Links Directory (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Column 1: Navigation */}
            <div className="space-y-3.5">
              <h4 className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-slate-400">
                Navigation
              </h4>
              <ul className="space-y-2.5">
                {portfolioLinks.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      onMouseEnter={playHoverSound}
                      className="text-[13px] font-semibold text-slate-700 hover:text-blue-700 transition-colors cursor-pointer text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Shipped Projects */}
            <div className="space-y-3.5">
              <h4 className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-slate-400">
                Live Platforms
              </h4>
              <ul className="space-y-2.5">
                {flagshipBuilds.map((proj) => (
                  <li key={proj.label}>
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={playHoverSound}
                      className="group inline-flex items-center gap-1 text-[13px] font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                    >
                      <span>{proj.label}</span>
                      <FiArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Direct Contact & CV */}
            <div className="space-y-3.5 col-span-2 sm:col-span-1">
              <h4 className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-slate-400">
                Connect
              </h4>
              <div className="space-y-2.5 text-[13px]">
                <a
                  href="mailto:sayantanmaji2005@gmail.com"
                  className="block font-semibold text-slate-700 hover:text-blue-700 transition-colors truncate"
                >
                  sayantanmaji2005@gmail.com
                </a>
                <a
                  href="tel:+919002761536"
                  className="block font-mono text-xs font-semibold text-slate-600 hover:text-blue-700 transition-colors"
                >
                  +91 9002761536
                </a>
                <a
                  href="/Sayantan_Maji_Resume.pdf"
                  download="Sayantan_Maji_Resume.pdf"
                  onClick={playClickSound}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 mt-1 rounded-full bg-slate-100 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-xs font-bold text-slate-800 hover:text-blue-700 transition-colors"
                >
                  <FiDownload className="w-3 h-3" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Social Icons & Back to Top Pill */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs font-mono text-slate-500 font-medium">
            <span>© {new Date().getFullYear()} Sayantan Maji. All rights reserved.</span>
            <span className="hidden sm:inline text-slate-300">·</span>
            <span className="text-slate-500">B.Tech CSE (2023–2027)</span>
          </div>

          <div className="flex items-center gap-2.5">
            {socialLinks.map((s) => {
              const Icon = s.icon;
              return (
                <motion.a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  onMouseEnter={playHoverSound}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-full border border-slate-200 bg-slate-50 hover:bg-white hover:border-blue-500/50 text-slate-700 hover:text-blue-700 transition-all flex items-center justify-center shadow-2xs"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              );
            })}

            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-slate-900 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer ml-1"
            >
              <span>Back to top</span>
              <FiArrowUp className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
