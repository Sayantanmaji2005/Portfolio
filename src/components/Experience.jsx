import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';
import { FiBriefcase, FiCalendar, FiCheck, FiEye, FiPlay, FiX } from 'react-icons/fi';
import ComicCertificateReveal from './ComicCertificateReveal';
import AiForEveryoneShowcase from './AiForEveryoneShowcase';
import CdacShowcase from './CdacShowcase';

const Experience = () => {
  const containerRef = useRef(null);
  const expPicRef = useRef(null);
  const [openCertIndex, setOpenCertIndex] = useState(null);
  const [showcaseState, setShowcaseState] = useState({ key: null, rect: null });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const { scrollYProgress: expPicScroll } = useScroll({
    target: expPicRef,
    offset: ['start 96%', 'start 38%'],
  });
  const smoothExpPicScroll = useSpring(expPicScroll, { stiffness: 120, damping: 24, mass: 0.35 });
  const expPicY = useTransform(smoothExpPicScroll, [0, 1], [34, 0]);
  const expPicScale = useTransform(smoothExpPicScroll, [0, 1], [0.92, 1]);
  const expPicRotate = useTransform(smoothExpPicScroll, [0, 1], [-1.5, 0]);
  const expPicOpacity = useTransform(smoothExpPicScroll, [0, 0.35, 1], [0.15, 0.9, 1]);

  const experiences = [
    {
      company: 'AI For Everyone',
      color: '#2563EB',
      glow: 'rgba(37,99,235,0.08)',
      role: 'AI Builder Intern',
      period: '23 Mar 2026 – 09 May 2026',
      domain: 'IT / Computers - Software',
      tasks: [
        'Successfully completed the AI for Engineers training program and earned the Certified AI Builder – Level II certification.',
        'Gained practical experience in designing, building, automating, and deploying AI-powered workflows and applications.',
        'Developed skills in AI solution design, prompt engineering, workflow automation, innovation, and solving real-world engineering problems using artificial intelligence technologies.',
      ],
      skills: ['Artificial Intelligence', 'Machine Learning', 'Prompt Engineering', 'Generative AI', 'ChatGPT', 'Claude AI'],
      certificateUrl: '/Ai-cirtificate.jpeg',
      showcaseKey: 'ai-for-everyone',
    },
    {
      company: 'CDAC, Kolkata',
      color: '#10B981',
      glow: 'rgba(16,185,129,0.08)',
      role: 'Full Stack Development Intern',
      period: '05 Jan 2026 – 30 Jan 2026',
      domain: 'IT / Computers - Software',
      tasks: [
        'Learned and worked with the MERN stack, including MongoDB, Express.js, React.js, and Node.js for full-stack web development.',
        'Developed skills in building dynamic, responsive, and scalable web applications using JavaScript for both frontend and backend.',
        'Focused on improving development skills and building innovative projects that solve real-world problems.',
      ],
      skills: ['HTML5', 'React.js', 'JavaScript', 'MongoDB', 'CSS', 'Express.js', 'Node.js'],
      certificateUrl: '/CDAC_Certificate.jpeg',
      showcaseKey: 'cdac',
    },
  ];

  return (
    <section id="experience" className="py-20 relative z-10 w-full overflow-hidden">
      {/* ── WORK EXPERIENCE SPIDER-MAN BACKGROUND + 2D SPIDER-WEBS ── */}
      <div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-white"
        style={{ transform: 'translateZ(0)' }}
      >
        <img
          src="/exp-spidey-bg.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-[50%_20%] opacity-[0.44] sm:opacity-[0.48] saturate-[0.92] brightness-[1.04] contrast-[0.98] select-none"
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
              'radial-gradient(ellipse at 50% 60%, rgba(255, 255, 255, 0.48) 0%, rgba(255, 255, 255, 0.14) 55%, transparent 82%)',
          }}
        />

        {/* Top-Right 2D Comic Spider-Web SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 320"
          className="absolute top-0 -right-4 w-56 sm:w-72 md:w-80 h-56 sm:h-72 md:h-80 opacity-[0.18] text-[#090B10]"
          fill="none"
        >
          <path d="M320 0 L100 310 M320 0 L30 230 M320 0 L0 140 M320 0 L205 320 M320 0 L0 50" stroke="currentColor" strokeWidth="1.5" />
          <path d="M255 0 Q258 58 220 92 Q178 72 152 38" stroke="#DC2626" strokeWidth="1.5" />
          <path d="M185 0 Q194 112 132 168 Q75 138 45 78" stroke="#1D4ED8" strokeWidth="1.5" />
          <path d="M110 0 Q126 168 38 238" stroke="currentColor" strokeWidth="1.4" />
        </svg>

        {/* Bottom-Left 2D Comic Spider-Web SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 300 300"
          className="absolute -bottom-4 -left-4 w-52 sm:w-64 md:w-72 h-52 sm:h-64 md:h-72 opacity-[0.16] text-[#090B10]"
          fill="none"
        >
          <path d="M0 300 L215 15 M0 300 L265 95 M0 300 L295 190 M0 300 L110 5 M0 300 L290 265" stroke="currentColor" strokeWidth="1.5" />
          <path d="M0 228 Q58 226 88 188 Q74 148 36 128" stroke="#1D4ED8" strokeWidth="1.5" />
          <path d="M0 156 Q96 154 145 102 Q122 52 68 25" stroke="#DC2626" strokeWidth="1.5" />
          <path d="M0 84 Q142 82 215 15" stroke="currentColor" strokeWidth="1.4" />
        </svg>

        {/* Subtle Mid-Left Drifting Silk Web Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          className="hidden lg:block absolute top-[38%] -left-6 w-48 h-48 opacity-[0.13] text-[#090B10]"
          fill="none"
        >
          <path d="M0 110 L205 30 M0 110 L215 110 M0 110 L195 190 M0 110 L120 12 M0 110 L115 208" stroke="currentColor" strokeWidth="1.3" />
          <path d="M48 64 Q68 110 48 156" stroke="#DC2626" strokeWidth="1.3" />
          <path d="M98 42 Q128 110 98 178" stroke="#1D4ED8" strokeWidth="1.3" />
          <path d="M150 26 Q188 110 150 194" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Header with Desk Illustration anchored flush right above Heading (Open Canvas, No Box) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1.0] }}
        className="text-left mb-14"
      >
        <div
          ref={expPicRef}
          className="relative flex items-end justify-start border-b border-slate-200/90 mb-4 overflow-hidden pt-2"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-10 w-72 h-48 rounded-full opacity-70"
            style={{
              background: 'radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, transparent 70%)',
            }}
          />
          <motion.img
            src="/experience-sayantan.png"
            alt="Sayantan Maji — Work Experience"
            style={{
              y: expPicY,
              scale: expPicScale,
              rotate: expPicRotate,
              opacity: expPicOpacity,
              transformOrigin: 'bottom center',
              willChange: 'transform, opacity',
            }}
            className="relative z-10 w-full max-w-[440px] sm:max-w-[500px] h-auto object-contain object-bottom drop-shadow-[0_12px_22px_rgba(15,23,42,0.1)]"
          />
        </div>

        <span className="section-label">03 // Work Experience</span>
        <h3
          className="text-4xl sm:text-5xl md:text-6xl font-bold mt-2 mb-3 tracking-tight text-[#090B10]"
          style={{ fontFamily: "'Kalam', cursive" }}
        >
          <span className="text-gradient">Work</span>
          <span> Experience</span>
        </h3>
        <p
          className="text-base sm:text-[19px] max-w-xl leading-relaxed text-slate-700 font-normal"
          style={{ fontFamily: "'Kalam', cursive" }}
        >
          Internships and collaborative software development experience.
        </p>
      </motion.div>

      <div ref={containerRef} className="relative max-w-3xl mx-auto pb-4">
        {/* Background faded track */}
        <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-[2.5px] bg-[#090B10]/15 z-0" />

        {/* Glowing vertical timeline track (GPU transform-only scaleY — zero scroll reflow) */}
        <motion.div
          className="absolute left-4 sm:left-6 top-2 bottom-2 w-[2.5px] bg-gradient-to-b from-[#DC2626] via-[#1D4ED8] to-[#090B10] z-10 origin-top"
          style={{
            scaleY: lineScale,
            willChange: 'transform',
            boxShadow: '0 0 10px rgba(220,38,38,0.45)',
          }}
        />

        {/* Timeline Items */}
        {experiences.map((exp, index) => (
          <div key={index} className="relative pl-12 sm:pl-16 mb-8 group">
            {/* Timeline node */}
            <div className="absolute left-4 sm:left-6 top-1.5 -translate-x-1/2 z-20 flex items-center justify-center">
              <motion.div
                className="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors"
                style={{ background: '#FFFFFF', borderColor: index % 2 === 0 ? '#DC2626' : '#1D4ED8', boxShadow: '2px 2px 0px #090B10' }}
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
              >
                <div className="w-2 h-2 rounded-full transition-colors" style={{ background: index % 2 === 0 ? '#DC2626' : '#1D4ED8' }} />
              </motion.div>
            </div>

            {/* Content card */}
            <motion.div
              className="bento-card p-6 sm:p-8 transition-all duration-300 relative overflow-hidden"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ willChange: 'transform, opacity' }}
            >
              {/* Header details */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-4 mb-5">
                <div>
                  <h4
                    className="text-lg sm:text-2xl font-bold flex items-center gap-2 text-[#090B10]"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    <FiBriefcase className="w-4.5 h-4.5" style={{ color: index % 2 === 0 ? '#DC2626' : '#1D4ED8' }} />
                    {exp.company}
                  </h4>
                  <p
                    className="text-sm sm:text-base font-bold mt-0.5 text-[#1D4ED8]"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    {exp.role}
                  </p>
                </div>
                <div className="flex flex-col items-start sm:items-end gap-0.5 font-mono text-xs">
                  <span className="flex items-center gap-1.5 font-bold" style={{ color: index % 2 === 0 ? '#DC2626' : '#1D4ED8' }}>
                    <FiCalendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </span>
                  <span className="text-[11px] text-slate-600 font-semibold">{exp.domain}</span>
                </div>
              </div>

              {/* Duties / Achievements */}
              <div className="space-y-3.5 mb-6">
                {exp.tasks.map((task, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-sm sm:text-[16px] leading-relaxed text-slate-800"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    <span className="mt-1 p-0.5 rounded flex-shrink-0 bg-red-50 text-[#DC2626] border border-[#090B10]/40">
                      <FiCheck className="w-3 h-3" />
                    </span>
                    <span>{task}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack badges */}
              <div className="space-y-2 pt-4 border-t border-slate-200 dark:border-white/10">
                <span className="text-[10px] font-mono tracking-widest uppercase font-bold block text-slate-500 dark:text-slate-400">
                  Skills Practiced:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {exp.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      className="px-2.5 py-1 rounded-xl text-[10px] font-mono font-semibold transition-all border bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10"
                      whileHover={{ scale: 1.05 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>

              {exp.certificateUrl && (
                <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10 flex flex-col items-start">
                  <div className="w-full flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenCertIndex((prev) => (prev === index ? null : index))
                      }
                      className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-white text-sm font-bold border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] transition-all cursor-pointer hover:scale-105 ${
                        openCertIndex === index
                          ? 'bg-[#090B10] hover:bg-slate-800'
                          : 'bg-[#DC2626] hover:bg-[#b91c1c]'
                      }`}
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      {openCertIndex === index ? (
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

                    {exp.showcaseKey && (
                      <button
                        type="button"
                        onClick={(e) =>
                          setShowcaseState({
                            key: exp.showcaseKey,
                            rect: e.currentTarget.getBoundingClientRect(),
                          })
                        }
                        title={`Open ${exp.company} Showcase`}
                        aria-label={`Open ${exp.company} Showcase`}
                        className="w-11 h-11 rounded-full border-[1.5px] border-[#090B10] bg-white flex items-center justify-center text-[#DC2626] shadow-[3px_3px_0px_#090B10] hover:scale-110 transition-transform cursor-pointer shrink-0"
                      >
                        <FiPlay className="w-4 h-4 ml-0.5 fill-current" />
                      </button>
                    )}
                  </div>

                  <AnimatePresence initial={false}>
                    {openCertIndex === index && (
                      <ComicCertificateReveal
                        certificate={{
                          title: `${exp.company} Certification`,
                          issuer: `${exp.role} · ${exp.period}`,
                          url: exp.certificateUrl,
                        }}
                        onClose={() => setOpenCertIndex(null)}
                      />
                    )}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          </div>
        ))}
      </div>
      </div>

      {/* AI For Everyone Landscape Video + Team Moments Showcase */}
      <AiForEveryoneShowcase
        isOpen={showcaseState.key === 'ai-for-everyone'}
        originRect={showcaseState.rect}
        onClose={() => setShowcaseState({ key: null, rect: null })}
      />

      {/* C-DAC Kolkata Cohort Photo + Official Certificate Showcase */}
      <CdacShowcase
        isOpen={showcaseState.key === 'cdac'}
        originRect={showcaseState.rect}
        onClose={() => setShowcaseState({ key: null, rect: null })}
      />
    </section>
  );
};

export default Experience;
