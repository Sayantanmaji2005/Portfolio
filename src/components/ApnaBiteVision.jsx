import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiZap, FiCheck, FiArrowRight,
  FiTarget, FiTrendingUp
} from 'react-icons/fi';
import { FaUtensils, FaStore, FaMotorcycle, FaLaptopCode } from 'react-icons/fa6';

const ApnaBiteVision = () => {
  const pillars = [
    {
      icon: <FaStore className="text-orange-600 dark:text-orange-400 text-xl" />,
      role: 'Local Kitchens',
      desc: 'Empower neighborhood restaurants, dhabas & home kitchens to go digital effortlessly.',
      color: 'border-orange-500/30 bg-orange-50/80 dark:bg-orange-500/5 text-orange-950 dark:text-orange-300'
    },
    {
      icon: <FaMotorcycle className="text-amber-600 dark:text-amber-400 text-xl" />,
      role: 'Hyperlocal Riders',
      desc: 'Enable fast, reliable doorstep delivery & local employment across towns.',
      color: 'border-amber-500/30 bg-amber-50/80 dark:bg-amber-500/5 text-amber-950 dark:text-amber-300'
    },
    {
      icon: <FaUtensils className="text-rose-600 dark:text-rose-400 text-xl" />,
      role: 'Food Lovers',
      desc: 'Enjoy hot Biryani, Kathi Rolls, Thalis & Bengali specials in one tap.',
      color: 'border-rose-500/30 bg-rose-50/80 dark:bg-rose-500/5 text-rose-950 dark:text-rose-300'
    },
    {
      icon: <FaLaptopCode className="text-purple-600 dark:text-purple-400 text-xl" />,
      role: 'Technologists',
      desc: 'Engineer zero-friction ordering, instant confirmation & smart delivery routing.',
      color: 'border-purple-500/30 bg-purple-50/80 dark:bg-purple-500/5 text-purple-950 dark:text-purple-300'
    }
  ];

  const innovationStreams = [
    {
      title: 'Local Kitchen Onboarding',
      highlight: 'Zero-Barrier Digital Storefront',
      desc: 'Giving local eateries, sweet shops, and regional kitchens a clean online storefront without complex onboarding or metro-only barriers.'
    },
    {
      title: 'Curated Food Discovery',
      highlight: 'Built for Regional Cravings',
      desc: 'From Biryani and Tandoori Rolls to Bengali Specials and Home Thalis — organized for fast browsing, clear pricing, and promo deals.'
    },
    {
      title: 'Instant Order Pipeline',
      highlight: 'Real-Time Trust & Confirmation',
      desc: 'Automated order IDs, instant confirmation emails, and location-aware delivery selection so every customer orders with confidence.'
    }
  ];

  return (
    <section id="apnabite-vision" className="py-24 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Dynamic Ambient Orange Food-Tech Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] rounded-full blur-[180px] bg-orange-500/15 pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full blur-[160px] bg-amber-500/10 pointer-events-none -z-10" />

      {/* Section Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 mb-3.5 shadow-sm">
          <FaUtensils className="w-3.5 h-3.5 text-orange-500" />
          <span>08 // HYPERLOCAL FOOD-TECH ECOSYSTEM • FOUNDER'S MANIFESTO</span>
        </div>

        <h3 
          className="text-4xl sm:text-5xl md:text-6xl font-black mb-4 tracking-tight text-slate-900 dark:text-white"
          style={{ fontFamily: 'Syne, Outfit, sans-serif' }}
        >
          <span>ApnaBite: </span>
          <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 bg-clip-text text-transparent">
            Serving Every Town
          </span>
        </h3>
        <p className="text-base sm:text-lg max-w-2xl mx-auto text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
          "Great food delivery shouldn't stop at metro borders. As a Computer Science engineer, I built ApnaBite to bring neighborhood kitchens to every doorstep."
        </p>
      </motion.div>

      {/* ─────────────────────────────────────────────────────────────
          MAIN MANIFESTO DISPLAY CARD
         ───────────────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="relative rounded-3xl p-6 sm:p-10 md:p-12 bg-white/95 dark:bg-[#140E0A]/90 border border-orange-500/30 dark:border-orange-500/30 backdrop-blur-xl shadow-2xl overflow-hidden"
        style={{
          boxShadow: '0 25px 70px -15px rgba(234, 88, 12, 0.15), 0 0 0 1px rgba(234, 88, 12, 0.1)'
        }}
      >
        {/* Subtle decorative grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(234,88,12,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(234,88,12,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        {/* Top Floating Badge Bar */}
        <div className="relative z-10 flex items-center gap-3.5 pb-6 border-b border-slate-200 dark:border-white/10">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 border border-orange-400/50 p-2.5 flex items-center justify-center shadow-md overflow-hidden flex-shrink-0 group hover:scale-105 transition-transform text-white">
            <FaUtensils className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white font-heading tracking-tight">
              The ApnaBite Manifesto
            </h4>
            <p className="text-xs font-mono text-orange-600 dark:text-orange-400 font-semibold">
              By Sayantan Maji • B.Tech CSE Founder &amp; Architect
            </p>
          </div>
        </div>

        {/* ── MANIFESTO SPEECH BODY ── */}
        <div className="relative z-10 py-8 space-y-8 text-slate-700 dark:text-slate-200 font-sans leading-relaxed">
          
          {/* Key Opening Statement Quote */}
          <div className="p-6 sm:p-8 rounded-2xl bg-orange-50/90 dark:bg-orange-950/20 border-l-4 border-orange-500 dark:border-orange-400 shadow-sm">
            <p className="text-lg sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-orange-200 italic font-serif leading-snug">
              "Most delivery giants focus only on big metro cities. Local towns and neighborhood kitchens are left behind.<br className="hidden sm:block" />
              <span className="text-orange-600 dark:text-orange-400 not-italic font-sans font-black mt-2 block">
                At ApnaBite, we don't see smaller towns as too small. We see them as home.
              </span>"
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 font-mono font-medium">
              — Because fast, fresh, and affordable food delivery belongs to everyone.
            </p>
          </div>

          {/* 4 Synergy Pillars */}
          <div className="space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-orange-600 dark:text-orange-400 font-bold block flex items-center gap-2">
              <FiTarget className="w-4 h-4" />
              The Hyperlocal Food Convergence
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {pillars.map((p, idx) => (
                <motion.div
                  key={p.role}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.08 }}
                  className={`p-4 rounded-2xl border ${p.color} transition-all duration-300 hover:scale-102 flex flex-col justify-between`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-xl bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-xs">
                      {p.icon}
                    </div>
                    <h5 className="font-bold text-sm text-slate-900 dark:text-white font-sans">{p.role}</h5>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-normal">
                    {p.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Role Amplification Paragraph */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-2">
            <div className="md:col-span-7 space-y-3">
              <h4 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight" style={{ fontFamily: 'Syne, Outfit, sans-serif' }}>
                Bringing Every Local Taste Online
              </h4>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                My goal is <strong className="text-slate-900 dark:text-white">not to replace local food culture with faceless cloud chains</strong>. My goal is to <span className="text-orange-600 dark:text-orange-400 font-bold underline underline-offset-4 decoration-orange-500/50">empower neighborhood kitchens with modern technology</span>.
              </p>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                With ApnaBite, I am building more than an ordering interface — I am building a <strong className="text-orange-700 dark:text-orange-300">hyperlocal delivery ecosystem</strong> where trusted local restaurants, riders, and families connect seamlessly in one tap.
              </p>
            </div>

            <div className="md:col-span-5 p-5 rounded-2xl bg-orange-50/80 dark:bg-slate-900/90 border border-orange-500/30 dark:border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-orange-700 dark:text-orange-400 font-mono text-xs font-bold">
                <FiZap className="w-4 h-4 animate-pulse text-orange-600 dark:text-orange-400" />
                <span>The 3-Step Delivery Promise</span>
              </div>
              <div className="space-y-2 text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-orange-500/20 dark:border-slate-700 flex items-center gap-2 text-slate-800 dark:text-slate-200 font-semibold shadow-xs">
                  <span className="text-orange-600 dark:text-orange-400 font-bold">1.</span>
                  <span>Local taste stays authentic.</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-orange-500/20 dark:border-slate-700 flex items-center gap-2 text-slate-800 dark:text-slate-200 font-semibold shadow-xs">
                  <span className="text-orange-600 dark:text-orange-400 font-bold">2.</span>
                  <span>Ordering stays 1-tap simple.</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-orange-500/20 dark:border-slate-700 flex items-center gap-2 text-slate-800 dark:text-slate-200 font-semibold shadow-xs">
                  <span className="text-orange-600 dark:text-orange-400 font-bold">3.</span>
                  <span>Fresh meals reach every doorstep.</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Innovation Streams */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {innovationStreams.map((stream) => (
              <div
                key={stream.title}
                className="p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-3"
              >
                <div>
                  <span className="text-[11px] font-mono font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider block mb-1">
                    {stream.highlight}
                  </span>
                  <h5 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mb-2">
                    {stream.title}
                  </h5>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    {stream.desc}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[10px] font-mono text-orange-600 dark:text-orange-500 flex items-center gap-1 font-semibold">
                  <FiCheck className="w-3 h-3" />
                  <span>ApnaBite Platform Pipeline</span>
                </div>
              </div>
            ))}
          </div>

          {/* Closing Philosophy Callout */}
          <div className="pt-4">
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#2B1205] via-[#3B1806] to-[#1F0B03] border border-orange-500/40 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-72 h-72 bg-orange-500/25 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 space-y-3.5">
                <p className="text-xs sm:text-sm !text-orange-300 font-mono font-bold uppercase tracking-wider flex items-center gap-2">
                  <FiTrendingUp className="!text-orange-400 text-base" />
                  <span>The Neighborhood First Principle</span>
                </p>
                <h4 className="text-xl sm:text-3xl font-black tracking-tight !text-white font-heading leading-tight">
                  "Every town has flavors worth sharing. With the right technology, a local kitchen can serve an entire community in minutes."
                </h4>
                <p className="text-xs sm:text-sm !text-orange-100/95 leading-relaxed max-w-3xl pt-1 font-medium">
                  Give local eateries the right digital storefront, reliable hyperlocal delivery, and effortless ordering — and community commerce thrives. <strong className="!text-orange-300 font-bold">ApnaBite is that platform.</strong>
                </p>
                
                <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-orange-500/30 text-xs font-mono">
                  <span className="!text-orange-300 font-bold tracking-wide flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-orange-500 text-white flex items-center justify-center shadow-sm">
                      <FaUtensils className="w-2.5 h-2.5" />
                    </span>
                    <span>ApnaBite — Fresh Food, Hyperlocal Speed, Built for Every Town.</span>
                  </span>
                  <a
                    href="https://apna-bite.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 !text-white bg-orange-600 hover:bg-orange-500 px-4 py-2 rounded-xl font-sans font-bold transition-all shadow-md hover:shadow-orange-500/25 cursor-pointer"
                  >
                    <span>Launch Live Platform</span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

      </motion.div>
    </section>
  );
};

export default ApnaBiteVision;
