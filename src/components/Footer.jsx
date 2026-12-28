import { useLayoutEffect, useRef } from 'react';
import { FiArrowUp, FiArrowUpRight, FiMapPin, FiDownload, FiMail } from 'react-icons/fi';
import {
  FaGithub,
  FaLinkedinIn,
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaPaperPlane,
} from 'react-icons/fa6';
import { motion } from 'framer-motion';
import { playClickSound, playHoverSound } from '../utils/soundFx';
import MarvelNameLogo from './MarvelNameLogo';

const Footer = () => {
  const displayWrapRef = useRef(null);
  const displayLogoRef = useRef(null);

  useLayoutEffect(() => {
    const wrap = displayWrapRef.current;
    const logo = displayLogoRef.current;
    if (!wrap || !logo) return undefined;

    const fitEdgeToEdge = () => {
      const style = getComputedStyle(wrap);
      const availW =
        wrap.clientWidth - parseFloat(style.paddingLeft || 0) - parseFloat(style.paddingRight || 0);
      const currentSize = parseFloat(getComputedStyle(logo).fontSize);
      const measuredW = logo.getBoundingClientRect().width;
      if (availW <= 0 || measuredW <= 0 || !currentSize) return;

      const targetSize = Math.max(24, Math.min(480, (availW / measuredW) * currentSize * 0.994));
      if (Math.abs(targetSize - currentSize) > 0.5) {
        logo.style.fontSize = `${targetSize.toFixed(2)}px`;
      }
    };

    let cancelled = false;
    fitEdgeToEdge();

    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(fitEdgeToEdge);
      ro.observe(wrap);
    }
    window.addEventListener('resize', fitEdgeToEdge);
    document.fonts?.ready?.then(() => {
      if (!cancelled) fitEdgeToEdge();
    });

    return () => {
      cancelled = true;
      ro?.disconnect();
      window.removeEventListener('resize', fitEdgeToEdge);
    };
  }, []);
  const socialLinks = [
    {
      name: 'GitHub',
      icon: FaGithub,
      url: 'https://github.com/Sayantanmaji2005',
      bgStyle: { background: '#181717' },
    },
    {
      name: 'LinkedIn',
      icon: FaLinkedinIn,
      url: 'https://www.linkedin.com/in/sayantan-maji-576914311',
      bgStyle: { background: '#0A66C2' },
    },
    {
      name: 'Email',
      icon: FiMail,
      url: 'mailto:sayantanmaji2005@gmail.com',
      bgStyle: { background: '#EA4335' },
    },
    {
      name: 'WhatsApp',
      icon: FaWhatsapp,
      url: 'https://wa.me/919002761536',
      bgStyle: { background: '#25D366' },
    },
    {
      name: 'Facebook',
      icon: FaFacebookF,
      url: 'https://www.facebook.com/Itz.Sayan.20',
      bgStyle: { background: '#1877F2' },
    },
    {
      name: 'Instagram',
      icon: FaInstagram,
      url: 'https://www.instagram.com/itz.sayan.21/',
      bgStyle: {
        background:
          'linear-gradient(45deg, #F58529 0%, #DD2A7B 50%, #8134AF 82%, #515BD4 100%)',
      },
    },
    {
      name: 'Telegram',
      icon: FaPaperPlane,
      url: 'https://t.me/+919002761536',
      bgStyle: { background: '#26A5E4' },
      iconClass: '-translate-x-[1px] translate-y-[0.5px]',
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
    <footer className="relative z-10 w-full text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:pl-28 xl:pl-32 2xl:pl-8 lg:pr-8 pt-44 sm:pt-60 md:pt-72">
      <div className="relative">
        {/* ── SPIDER-MAN LEANING AGAINST LEFT BORDER OF FOOTER CARD ── */}
        <motion.div
          initial={{ opacity: 0, x: -22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none hidden lg:flex flex-col items-center absolute right-full bottom-0 -mr-[10px] xl:-mr-[12px] z-20 w-[108px] xl:w-[122px] select-none"
          style={{ transformOrigin: 'bottom right', willChange: 'transform, opacity' }}
        >
          <img
            src="/footer-spidey-lean.png"
            alt="Spider-Man leaning against footer"
            draggable={false}
            className="w-full h-auto object-contain rotate-[2.5deg] drop-shadow-[6px_10px_16px_rgba(9,11,16,0.22)]"
          />
          {/* Subtle Floor Shadow under Boots */}
          <div
            aria-hidden="true"
            className="-mt-1.5 w-[76%] h-3 rounded-full"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(9,11,16,0.32) 0%, transparent 72%)',
            }}
          />
        </motion.div>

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

        {/* Crisp Rounded Spider-Man 2D Light-Themed Footer Card */}
        <div
          className="relative z-10 overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#F8FAFF] border-2 border-[#090B10] shadow-[6px_6px_0px_#090B10] px-5 sm:px-9 lg:px-11 pt-9 sm:pt-11 pb-7 sm:pb-9"
          style={{
            background:
              'linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 46%, #FFF1F2 100%)',
          }}
        >
          {/* Subtle 2D Comic Halftone Dots & Corner Spider-Web Accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-50"
            style={{
              backgroundImage:
                'radial-gradient(rgba(29, 78, 216, 0.11) 1.25px, transparent 1.25px)',
              backgroundSize: '20px 20px',
            }}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 240 240"
            className="pointer-events-none hidden sm:block absolute -top-2 -right-2 w-44 md:w-52 h-44 md:h-52 z-0 opacity-[0.14] text-[#090B10]"
            fill="none"
          >
            <path d="M240 0 L65 220 M240 0 L25 155 M240 0 L5 85 M240 0 L150 235" stroke="currentColor" strokeWidth="1.4" />
            <path d="M188 0 Q190 44 160 72 Q126 56 108 28" stroke="#DC2626" strokeWidth="1.4" />
            <path d="M132 0 Q138 86 90 128 Q50 105 30 58" stroke="#1D4ED8" strokeWidth="1.4" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="pointer-events-none hidden sm:block absolute -bottom-2 -left-2 w-40 md:w-48 h-40 md:h-48 z-0 opacity-[0.13] text-[#090B10]"
            fill="none"
          >
            <path d="M0 220 L165 15 M0 220 L200 75 M0 220 L215 145 M0 220 L85 5" stroke="currentColor" strokeWidth="1.4" />
            <path d="M0 166 Q44 164 68 136 Q56 106 28 92" stroke="#1D4ED8" strokeWidth="1.4" />
            <path d="M0 112 Q72 110 108 72 Q90 36 50 18" stroke="#DC2626" strokeWidth="1.4" />
          </svg>

          {/* Soft Light-Colored SPIDER-MAN x SAYANTAN Watermark Centered in Footer Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 z-0 flex items-center justify-center px-6 sm:px-14"
          >
            <img
              src="/spidey-x-sayantan-logo.png"
              alt=""
              draggable={false}
              className="w-full max-w-[680px] h-auto object-contain opacity-[0.13] sm:opacity-[0.16] saturate-[0.82]"
            />
          </div>

        {/* Top Brand Signature + Socials Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#090B10]/15">
          {/* Left Column: Spider-Man Semi-Handwritten Name + Summary (5 Cols) */}
          <div className="lg:col-span-5 space-y-5">
            <button
              type="button"
              onClick={scrollToTop}
              className="text-left focus:outline-none cursor-pointer group block"
              aria-label="Scroll to top"
            >
              <MarvelNameLogo variant="footer" />
            </button>

            <p
              className="text-base sm:text-[17px] leading-relaxed text-slate-700 max-w-md font-normal"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              Full-Stack MERN Developer &amp; Certified AI Builder engineering scalable web platforms, diagnostic SaaS systems, and human-centered interfaces.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border-[1.5px] border-[#090B10] text-[#DC2626] text-xs font-bold shadow-[2px_2px_0px_#090B10]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DC2626]" />
                </span>
                Open for SDE &amp; AI Roles
              </span>

              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 font-bold">
                <FiMapPin className="w-3.5 h-3.5 text-[#1D4ED8]" />
                Haldia, West Bengal, IN
              </span>
            </div>
          </div>

          {/* Right Columns: Structured Links Directory (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Column 1: Navigation */}
            <div className="space-y-3.5">
              <h4
                className="text-xs font-bold uppercase tracking-[0.12em] text-[#1D4ED8]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                Navigation
              </h4>
              <ul className="space-y-2.5">
                {portfolioLinks.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      onMouseEnter={playHoverSound}
                      className="text-[15px] font-bold text-[#090B10] hover:text-[#DC2626] transition-colors cursor-pointer text-left"
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Shipped Projects */}
            <div className="space-y-3.5">
              <h4
                className="text-xs font-bold uppercase tracking-[0.12em] text-[#DC2626]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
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
                      className="group inline-flex items-center gap-1 text-[15px] font-bold text-[#090B10] hover:text-[#1D4ED8] transition-colors"
                      style={{ fontFamily: "'Kalam', cursive" }}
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
              <h4
                className="text-xs font-bold uppercase tracking-[0.12em] text-[#090B10]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                Connect
              </h4>
              <div className="space-y-2.5 text-[14px]">
                <a
                  href="mailto:sayantanmaji2005@gmail.com"
                  className="block font-bold text-[#090B10] hover:text-[#DC2626] transition-colors truncate"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  sayantanmaji2005@gmail.com
                </a>
                <a
                  href="tel:+919002761536"
                  className="block font-mono text-xs font-bold text-slate-600 hover:text-[#1D4ED8] transition-colors"
                >
                  +91 9002761536
                </a>
                <a
                  href="/Sayantan_Maji_Resume.pdf"
                  download="Sayantan_Maji_Resume.pdf"
                  onClick={playClickSound}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 mt-1 rounded-full bg-[#1D4ED8] hover:bg-[#1e40af] border-[1.5px] border-[#090B10] text-sm font-bold text-white shadow-[2px_2px_0px_#090B10] transition-colors"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  <FiDownload className="w-3.5 h-3.5" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Social Icons & Back to Top Pill */}
        <div className="relative z-10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs font-mono text-[#090B10]/75 font-semibold">
            <span>© {new Date().getFullYear()} Sayantan Maji. All rights reserved.</span>
            <span className="hidden sm:inline text-[#090B10]/30">·</span>
            <span className="text-[#1D4ED8] font-bold">B.Tech CSE (2023–2027)</span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2 sm:gap-2.5">
            {socialLinks.map((s) => {
              const Icon = s.icon;
              return (
                <motion.a
                  key={s.name}
                  href={s.url}
                  target={s.url.startsWith('mailto:') ? undefined : '_blank'}
                  rel={s.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  aria-label={s.name}
                  title={s.name}
                  onMouseEnter={playHoverSound}
                  onClick={playClickSound}
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.94, y: 0 }}
                  style={s.bgStyle}
                  className="w-9 h-9 rounded-full border-[1.5px] border-[#090B10] text-white transition-shadow flex items-center justify-center shadow-[2.5px_2.5px_0px_#090B10] hover:shadow-[4px_4px_0px_#090B10]"
                >
                  <Icon className={`w-4 h-4 ${s.iconClass || ''}`} />
                </motion.a>
              );
            })}

            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 px-5 h-9 rounded-full bg-[#DC2626] hover:bg-[#b91c1c] text-white text-sm font-bold border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] transition-colors cursor-pointer ml-1"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              <span>Back to top</span>
              <FiArrowUp className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
        </div>
      </div>
      </div>

      {/* Full Corner-to-Corner Edge Display Signature Below Footer */}
      <motion.div
        ref={displayWrapRef}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 sm:mt-10 w-full px-2 sm:px-4 md:px-6 pb-4 sm:pb-6 flex justify-center overflow-hidden"
      >
        <button
          type="button"
          onClick={scrollToTop}
          onMouseEnter={playHoverSound}
          aria-label="Sayantan Maji — Back to top"
          className="group inline-flex items-center justify-center focus:outline-none cursor-pointer transition-opacity duration-300"
        >
          <MarvelNameLogo variant="display" logoRef={displayLogoRef} />
        </button>
      </motion.div>
    </footer>
  );
};

export default Footer;
