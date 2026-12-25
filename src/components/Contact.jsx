import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMessageCircle,
  FiWifi,
  FiBattery,
  FiAlertCircle,
} from 'react-icons/fi';

const Contact = () => {
  const formRef = useRef();
  const contactPicRef = useRef(null);
  const { scrollYProgress: contactScrollProgress } = useScroll({
    target: contactPicRef,
    offset: ['start 96%', 'start 40%'],
  });
  const smoothContactScroll = useSpring(contactScrollProgress, { stiffness: 120, damping: 24, mass: 0.35 });
  const contactPicY = useTransform(smoothContactScroll, [0, 1], [36, 0]);
  const contactPicScale = useTransform(smoothContactScroll, [0, 1], [0.92, 1]);
  const contactPicRotate = useTransform(smoothContactScroll, [0, 1], [1.6, 0]);
  const contactPicOpacity = useTransform(smoothContactScroll, [0, 0.35, 1], [0.15, 0.9, 1]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [copiedText, setCopiedText] = useState('');
  const [isPhonePaused, setIsPhonePaused] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    emailjs.sendForm(
      'service_jaetnh9',
      'template_h777mu9',
      formRef.current,
      '38FgU95l0kT1y-_G2'
    ).then(() => {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000); // Reset after 5s
    }, (error) => {
        console.error('Email sending failed:', error.text);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
    });
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(''), 2000);
  };

  return (
    <section id="contact" className="py-20 relative z-10 w-full overflow-hidden">
      {/* ── CONTACT SECTION SPIDER-MAN BACKGROUND + SUBTLE 2D WEBS ── */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-white">
        <img
          src="/contact-spidey-bg.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-[50%_18%] opacity-[0.44] sm:opacity-[0.48] saturate-[0.92] brightness-[1.04] contrast-[0.98] select-none"
        />

        {/* Smooth White Top & Bottom Seamless Fade */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-white via-white/30 to-white"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 25% 55%, rgba(255, 255, 255, 0.5) 0%, rgba(255, 255, 255, 0.16) 52%, transparent 80%)',
          }}
        />

        {/* Subtle Top-Left 2D Spider-Web SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 300 300"
          className="hidden sm:block absolute top-0 -left-4 w-56 md:w-72 h-56 md:h-72 opacity-[0.15] text-[#090B10]"
          fill="none"
        >
          <path d="M0 0 L215 280 M0 0 L260 195 M0 0 L290 105 M0 0 L110 295 M0 0 L290 35" stroke="currentColor" strokeWidth="1.5" />
          <path d="M62 0 Q60 54 96 86 Q138 68 158 34" stroke="#DC2626" strokeWidth="1.5" />
          <path d="M132 0 Q124 106 184 158 Q232 130 258 72" stroke="#1D4ED8" strokeWidth="1.5" />
          <path d="M204 0 Q188 158 260 226" stroke="currentColor" strokeWidth="1.4" />
        </svg>

        {/* Subtle Bottom-Right 2D Spider-Web SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 300 300"
          className="hidden sm:block absolute -bottom-4 -right-4 w-56 md:w-72 h-56 md:h-72 opacity-[0.14] text-[#090B10]"
          fill="none"
        >
          <path d="M300 300 L85 15 M300 300 L35 95 M300 300 L5 190 M300 300 L190 5 M300 300 L10 265" stroke="currentColor" strokeWidth="1.5" />
          <path d="M300 228 Q242 226 212 188 Q226 148 264 128" stroke="#1D4ED8" strokeWidth="1.5" />
          <path d="M300 156 Q204 154 155 102 Q178 52 232 25" stroke="#DC2626" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Header Matching Reference Template */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1.0] }}
        className="mb-16 relative"
      >
        <span className="section-label mb-2">11 // Get In Touch</span>
        <span className="text-sm font-bold text-slate-600 block mb-2" style={{ fontFamily: "'Kalam', cursive" }}>That&apos;s all for now.</span>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight text-[#090B10]" style={{ fontFamily: "'Kalam', cursive" }}>
              Got a project in mind?<br />
              <span className="text-gradient">Let&apos;s talk</span>
            </h3>
          </div>

          {/* Large Floating Action Button (Spider-Man 2D Red Circle + Black Outline) */}
          <motion.a
            href="mailto:sayantanmaji2005@gmail.com"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#DC2626] hover:bg-[#b91c1c] text-white border-2 border-[#090B10] shadow-[5px_5px_0px_#090B10] flex items-center justify-center font-bold text-center text-base sm:text-lg transition-all cursor-pointer flex-shrink-0"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            Get in touch
          </motion.a>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        
        {/* Left Column: Open-Canvas Cutout Portrait + Clean Contact Details (No Box) */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col justify-end"
        >
          {/* Open-Canvas Transparent Illustration standing directly on the page with smooth scroll reveal */}
          <div
            ref={contactPicRef}
            className="relative flex items-end justify-center lg:justify-start pt-2 border-b border-slate-200/90 overflow-hidden"
          >
            {/* Subtle Ambient Radial Halo behind character (borderless, blended into page) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 lg:left-[42%] w-72 h-72 rounded-full opacity-75"
              style={{
                background: 'radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, transparent 70%)',
              }}
            />

            <motion.img
              src="/contact-sayantan.png"
              alt="Sayantan Maji — Contact Me"
              style={{
                y: contactPicY,
                scale: contactPicScale,
                rotate: contactPicRotate,
                opacity: contactPicOpacity,
                transformOrigin: 'bottom center',
                willChange: 'transform, opacity',
              }}
              className="relative z-10 w-full max-w-[430px] h-[250px] sm:h-[300px] lg:h-[330px] object-contain object-bottom drop-shadow-[0_14px_26px_rgba(15,23,42,0.12)]"
            />
          </div>

          {/* Minimal Quick Social Strip + Direct Contact Rows directly below baseline */}
          <div className="pt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-700">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Let&apos;s connect directly
              </span>

              <div className="flex items-center gap-2">
                <a
                  href="mailto:sayantanmaji2005@gmail.com"
                  aria-label="Email Sayantan"
                  title="Email"
                  className="p-2 rounded-full bg-white hover:bg-blue-600 text-blue-600 hover:text-white border border-slate-200 hover:border-blue-600 shadow-xs transition-all"
                >
                  <FiMail className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://wa.me/919002761536"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Sayantan"
                  title="WhatsApp"
                  className="p-2 rounded-full bg-white hover:bg-emerald-600 text-emerald-600 hover:text-white border border-slate-200 hover:border-emerald-600 shadow-xs transition-all"
                >
                  <FiMessageCircle className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/sayantan-maji-576914311"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="p-2 rounded-full bg-white hover:bg-sky-600 text-sky-600 hover:text-white border border-slate-200 hover:border-sky-600 shadow-xs transition-all"
                >
                  <FiLinkedin className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://github.com/Sayantanmaji2005"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="p-2 rounded-full bg-white hover:bg-slate-900 text-slate-800 hover:text-white border border-slate-200 hover:border-slate-900 shadow-xs transition-all"
                >
                  <FiGithub className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Clean Contact Info List */}
            <div className="space-y-3 pt-2 border-t border-slate-200/80">
              <div className="flex items-center gap-3.5 group">
                <div className="p-2.5 rounded-xl bg-blue-50 border-[1.5px] border-[#090B10] text-[#1D4ED8] shadow-[2px_2px_0px_#090B10] shrink-0">
                  <FiMail className="w-4 h-4" />
                </div>
                <div className="flex-grow min-w-0">
                  <span className="text-[10px] text-slate-500 font-mono block uppercase">Email Address</span>
                  <a
                    href="mailto:sayantanmaji2005@gmail.com"
                    className="text-sm sm:text-base text-[#090B10] font-bold hover:text-[#DC2626] transition-colors truncate block"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    sayantanmaji2005@gmail.com
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('sayantanmaji2005@gmail.com', 'email')}
                  className="p-2 rounded-lg bg-white hover:bg-blue-50 text-[#1D4ED8] border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] transition-colors cursor-pointer shrink-0"
                  title="Copy Email"
                >
                  {copiedText === 'email' ? <FiCheck className="w-3.5 h-3.5 text-[#DC2626]" /> : <FiCopy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 group">
                  <div className="p-2.5 rounded-xl bg-red-50 border-[1.5px] border-[#090B10] text-[#DC2626] shadow-[2px_2px_0px_#090B10] shrink-0">
                    <FiPhone className="w-4 h-4" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <span className="text-[10px] text-slate-500 font-mono block uppercase">Phone</span>
                    <a
                      href="tel:+919002761536"
                      className="text-sm text-[#090B10] font-bold hover:text-[#1D4ED8] transition-colors truncate block"
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      +91 9002761536
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('+91 9002761536', 'phone')}
                    className="p-1.5 rounded-lg bg-white hover:bg-red-50 text-[#DC2626] border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] transition-colors cursor-pointer shrink-0"
                    title="Copy Phone"
                  >
                    {copiedText === 'phone' ? <FiCheck className="w-3.5 h-3.5 text-[#1D4ED8]" /> : <FiCopy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 border-[1.5px] border-[#090B10] text-[#1D4ED8] shadow-[2px_2px_0px_#090B10] shrink-0">
                    <FiMapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] text-slate-500 font-mono block uppercase">Location</span>
                    <span
                      className="text-sm text-[#090B10] font-bold truncate block"
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      Haldia, WB, India
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Floating Smartphone Messenger (Razor-Sharp Contrast + Dynamic Float) */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col items-center justify-center pt-2 lg:pt-0"
        >
          {/* Smooth Vertical Float Assembly (Zero 3D rotation blur so all text stays 100% pixel-sharp) */}
          <motion.div
            onFocusCapture={() => setIsPhonePaused(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setIsPhonePaused(false);
              }
            }}
            onMouseEnter={() => setIsPhonePaused(true)}
            onMouseLeave={() => setIsPhonePaused(false)}
            animate={isPhonePaused ? { y: 0 } : { y: [-6, 6, -6] }}
            transition={
              isPhonePaused
                ? { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
                : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{ willChange: 'transform' }}
            className="relative w-full max-w-[385px] sm:max-w-[420px]"
          >
            {/* Left Side Volume & Silent Toggle Buttons (Valid arbitrary px positions) */}
            <span aria-hidden="true" className="hidden sm:block absolute -left-[3px] top-[96px] w-[3px] h-7 rounded-l-sm bg-slate-700" />
            <span aria-hidden="true" className="hidden sm:block absolute -left-[3px] top-[140px] w-[3px] h-11 rounded-l-sm bg-slate-700" />
            <span aria-hidden="true" className="hidden sm:block absolute -left-[3px] top-[194px] w-[3px] h-11 rounded-l-sm bg-slate-700" />
            {/* Right Side Power Button */}
            <span aria-hidden="true" className="hidden sm:block absolute -right-[3px] top-[154px] w-[3px] h-16 rounded-r-sm bg-slate-700" />

            {/* Titanium Graphite 3D Beveled Smartphone Outer Frame */}
            <div className="relative rounded-[44px] sm:rounded-[50px] p-[9px] sm:p-[11px] bg-gradient-to-br from-slate-600 via-slate-900 to-slate-800 shadow-[0_30px_70px_-14px_rgba(15,23,42,0.36),0_6px_18px_rgba(15,23,42,0.18),inset_0_1.5px_2px_rgba(255,255,255,0.35)] border border-slate-700">
              {/* Crisp Black Inner Bezel + Dynamic Island Screen */}
              <div className="relative rounded-[35px] sm:rounded-[39px] bg-[#090B10] p-[3px]">
                <div className="relative rounded-[32px] sm:rounded-[36px] bg-white overflow-hidden flex flex-col min-h-[555px] sm:min-h-[590px]">
                  {/* iOS Status Bar + Dynamic Island */}
                  <div className="relative flex items-center justify-between px-6 pt-3 pb-2 bg-[#F8FAFC] text-[11px] font-mono font-bold text-slate-900 select-none">
                    <span>9:41</span>
                    {/* Dynamic Island Pill */}
                    <div className="w-24 h-5 rounded-full bg-[#090B10] flex items-center justify-between px-2.5 shadow-inner">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-700" />
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-900">
                      <FiWifi className="w-3.5 h-3.5" />
                      <FiBattery className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Mobile Messenger App Header */}
                  <div className="px-4 sm:px-5 py-3 bg-[#F8FAFC] border-b border-slate-200 flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative shrink-0">
                        <img
                          src="/sayantan-avatar.jpg"
                          alt="Sayantan Maji"
                          className="w-9 h-9 rounded-full object-cover object-[50%_14%] bg-white border border-slate-300"
                        />
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
                      </div>
                      <div className="min-w-0">
                        <p
                          className="text-sm font-bold text-[#090B10] leading-tight truncate"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          Sayantan Maji
                        </p>
                        <p
                          className="text-xs text-[#DC2626] font-bold leading-tight mt-0.5"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          Direct Inbox · Online
                        </p>
                      </div>
                    </div>
                    <span
                      className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-[#090B10] text-xs font-bold text-[#1D4ED8] shrink-0"
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      DM
                    </span>
                  </div>

                  {/* Screen Body (Form / Animated Success View) */}
                  <div className="flex-1 flex flex-col justify-between p-4 sm:p-5 bg-white relative">
                    <AnimatePresence mode="wait">
                      {status === 'success' ? (
                        <motion.div
                          key="phone-success"
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.92 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="flex-1 flex flex-col items-center justify-center text-center px-3 py-8"
                        >
                          {/* Animated Green Checkmark with Expanding Ripple Rings */}
                          <div className="relative w-24 h-24 flex items-center justify-center mb-5">
                            <motion.span
                              initial={{ scale: 0.6, opacity: 0.7 }}
                              animate={{ scale: 1.55, opacity: 0 }}
                              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                              className="absolute inset-0 rounded-full border-2 border-emerald-400"
                            />
                            <motion.span
                              initial={{ scale: 0.6, opacity: 0.55 }}
                              animate={{ scale: 1.3, opacity: 0 }}
                              transition={{ duration: 1.4, delay: 0.35, repeat: Infinity, ease: 'easeOut' }}
                              className="absolute inset-2 rounded-full border border-emerald-300"
                            />

                            {/* Orbiting Sparkle Dots */}
                            {[
                              { x: -38, y: -26, delay: 0.15, size: 'w-2 h-2 bg-emerald-400' },
                              { x: 40, y: -22, delay: 0.25, size: 'w-1.5 h-1.5 bg-sky-400' },
                              { x: -34, y: 30, delay: 0.32, size: 'w-1.5 h-1.5 bg-emerald-500' },
                              { x: 36, y: 28, delay: 0.2, size: 'w-2 h-2 bg-teal-400' },
                            ].map((dot, idx) => (
                              <motion.span
                                key={idx}
                                initial={{ scale: 0, x: 0, y: 0, opacity: 0 }}
                                animate={{ scale: [0, 1.2, 1], x: dot.x, y: dot.y, opacity: [0, 1, 0.85] }}
                                transition={{ duration: 0.6, delay: dot.delay, ease: 'easeOut' }}
                                className={`absolute rounded-full ${dot.size}`}
                              />
                            ))}

                            <motion.div
                              initial={{ scale: 0, rotate: -30 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                              className="w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center shadow-[0_12px_30px_rgba(16,185,129,0.45)]"
                            >
                              <svg viewBox="0 0 36 36" className="w-11 h-11 text-white" fill="none" aria-hidden="true">
                                <motion.path
                                  d="M8.5 18.5L15 25L27.5 11.5"
                                  stroke="currentColor"
                                  strokeWidth="3.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  initial={{ pathLength: 0 }}
                                  animate={{ pathLength: 1 }}
                                  transition={{ duration: 0.48, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                                />
                              </svg>
                            </motion.div>
                          </div>

                          <motion.h4
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.28, duration: 0.35 }}
                            className="text-xl font-bold text-[#090B10] tracking-tight"
                            style={{ fontFamily: "'Kalam', cursive" }}
                          >
                            Message Sent Successfully!
                          </motion.h4>

                          <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.38, duration: 0.35 }}
                            className="text-sm text-slate-700 mt-2 max-w-[240px] leading-relaxed"
                            style={{ fontFamily: "'Kalam', cursive" }}
                          >
                            Delivered cleanly to Sayantan&apos;s inbox. He will get back to you soon.
                          </motion.p>

                          <motion.button
                            type="button"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.48, duration: 0.3 }}
                            onClick={() => setStatus('idle')}
                            className="mt-6 px-5 py-2 rounded-full bg-[#DC2626] hover:bg-[#b91c1c] text-white text-sm font-bold border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] transition-colors cursor-pointer"
                            style={{ fontFamily: "'Kalam', cursive" }}
                          >
                            Send Another Message
                          </motion.button>
                        </motion.div>
                      ) : (
                        <motion.form
                          key="phone-form"
                          ref={formRef}
                          onSubmit={handleSubmit}
                          className="space-y-3 flex-1 flex flex-col justify-between"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0, y: -12 }}
                          transition={{ duration: 0.22 }}
                        >
                          <div className="space-y-2.5">
                            {status === 'error' && (
                              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-medium">
                                <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>Delivery failed — please try again.</span>
                              </div>
                            )}

                            {/* Name */}
                            <div className="flex flex-col gap-1">
                              <label className="text-[11px] font-mono tracking-wider text-slate-900 uppercase font-extrabold ml-0.5">
                                Your Name
                              </label>
                              <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-[1.5px] border-slate-300 focus:border-blue-600 focus:bg-white focus:outline-none transition-colors text-[13px] font-semibold text-slate-950 placeholder:text-slate-500 placeholder:font-normal ${
                                  errors.name ? 'border-rose-500 focus:border-rose-500' : ''
                                }`}
                                placeholder="Enter your name..."
                              />
                              {errors.name && <span className="text-[11px] text-rose-600 font-mono font-semibold ml-0.5">{errors.name}</span>}
                            </div>

                            {/* Email */}
                            <div className="flex flex-col gap-1">
                              <label className="text-[11px] font-mono tracking-wider text-slate-900 uppercase font-extrabold ml-0.5">
                                Your Email
                              </label>
                              <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-[1.5px] border-slate-300 focus:border-blue-600 focus:bg-white focus:outline-none transition-colors text-[13px] font-semibold text-slate-950 placeholder:text-slate-500 placeholder:font-normal ${
                                  errors.email ? 'border-rose-500 focus:border-rose-500' : ''
                                }`}
                                placeholder="Enter your email address..."
                              />
                              {errors.email && <span className="text-[11px] text-rose-600 font-mono font-semibold ml-0.5">{errors.email}</span>}
                            </div>

                            {/* Subject */}
                            <div className="flex flex-col gap-1">
                              <label className="text-[11px] font-mono tracking-wider text-slate-900 uppercase font-extrabold ml-0.5">
                                Subject
                              </label>
                              <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleInputChange}
                                className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-[1.5px] border-slate-300 focus:border-blue-600 focus:bg-white focus:outline-none transition-colors text-[13px] font-semibold text-slate-950 placeholder:text-slate-500 placeholder:font-normal ${
                                  errors.subject ? 'border-rose-500 focus:border-rose-500' : ''
                                }`}
                                placeholder="Opportunity / Project Collaboration..."
                              />
                              {errors.subject && <span className="text-[11px] text-rose-600 font-mono font-semibold ml-0.5">{errors.subject}</span>}
                            </div>

                            {/* Message */}
                            <div className="flex flex-col gap-1">
                              <label className="text-[11px] font-mono tracking-wider text-slate-900 uppercase font-extrabold ml-0.5">
                                Message
                              </label>
                              <textarea
                                name="message"
                                rows="3"
                                value={formData.message}
                                onChange={handleInputChange}
                                className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-[1.5px] border-slate-300 focus:border-blue-600 focus:bg-white focus:outline-none transition-colors text-[13px] font-semibold text-slate-950 placeholder:text-slate-500 placeholder:font-normal resize-none ${
                                  errors.message ? 'border-rose-500 focus:border-rose-500' : ''
                                }`}
                                placeholder="Hi Sayantan..."
                              />
                              {errors.message && <span className="text-[11px] text-rose-600 font-mono font-semibold ml-0.5">{errors.message}</span>}
                            </div>
                          </div>

                          {/* Mobile Submit Pill Button */}
                          <button
                            type="submit"
                            disabled={status === 'sending'}
                            className="relative w-full py-3.5 mt-3 rounded-2xl font-bold uppercase tracking-wider text-white border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] overflow-hidden group disabled:opacity-75 transition-transform hover:scale-[1.015] active:scale-[0.98] cursor-pointer"
                            style={{ fontFamily: "'Kalam', cursive" }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-[#DC2626] via-[#1D4ED8] to-[#DC2626] bg-[length:200%_auto] animate-[gradient-shift_3s_ease_infinite]" />
                            <div className="relative flex items-center justify-center gap-2 text-sm">
                              {status === 'sending' ? (
                                <>
                                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                  <span>Sending...</span>
                                </>
                              ) : (
                                <>
                                  <span>Send Message</span>
                                  <FiSend className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                                </>
                              )}
                            </div>
                          </button>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Bottom iOS Home Indicator */}
                  <div className="py-2 bg-white flex justify-center shrink-0">
                    <span className="w-24 h-1 rounded-full bg-slate-300" />
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Floating Ground Shadow */}
            <motion.div
              aria-hidden="true"
              animate={isPhonePaused ? { scale: 1, opacity: 0.2 } : { scale: [0.92, 1.04, 0.92], opacity: [0.22, 0.14, 0.22] }}
              transition={isPhonePaused ? { duration: 0.35 } : { duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-auto mt-5 w-[74%] h-6 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(15,23,42,0.28) 0%, transparent 72%)',
              }}
            />
          </motion.div>
        </motion.div>

      </div>
      </div>
    </section>
  );
};

export default Contact;
