import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Ultra-High Performance Aesthetic Background (120 FPS, 0 Lag)
 * with subtle live scroll-linked parallax depth.
 */
const ProfessionalBackground = () => {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });

  const midGlowY = useTransform(smoothScroll, [0, 1], [0, -140]);
  const bottomGlowY = useTransform(smoothScroll, [0, 1], [0, 120]);
  const gridY = useTransform(smoothScroll, [0, 1], [0, -60]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1] bg-[var(--bg-base)] transition-colors duration-300">
      {/* ── Dark Mode Linear / Vercel Deep Atmosphere ── */}
      <div className="absolute inset-0 opacity-0 dark:opacity-100 bg-[#0B0F19] transition-opacity duration-300">
        {/* Developer Blueprint Micro-Dot Grid with live scroll drift */}
        <motion.div
          className="absolute -inset-20 opacity-30"
          style={{
            y: gridY,
            backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.16) 1px, transparent 1px)',
            backgroundSize: '28px 28px'
          }}
        />

        {/* Ambient Top Light Beam — Pure Gradient (0 CPU/GPU Lag) */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[450px]"
          style={{
            background: 'radial-gradient(ellipse at 50% 0%, rgba(56, 189, 248, 0.15) 0%, rgba(99, 102, 241, 0.08) 45%, transparent 70%)'
          }}
        />

        {/* Ambient Mid-Right Glow */}
        <motion.div
          className="absolute top-[35%] right-[5%] w-[600px] h-[600px]"
          style={{
            y: midGlowY,
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.10) 0%, rgba(99, 102, 241, 0.04) 40%, transparent 70%)'
          }}
        />

        {/* Ambient Bottom-Left Glow */}
        <motion.div
          className="absolute bottom-[10%] left-[5%] w-[600px] h-[600px]"
          style={{
            y: bottomGlowY,
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.09) 0%, rgba(37, 99, 235, 0.03) 40%, transparent 70%)'
          }}
        />
      </div>

      {/* ── Spider-Man 2D Crisp White Studio Atmosphere ── */}
      <div className="absolute inset-0 opacity-100 dark:opacity-0 bg-white transition-opacity duration-300">
        {/* Crisp Architectural Micro-Dot Grid */}
        <motion.div
          className="absolute -inset-20 opacity-[0.22]"
          style={{
            y: gridY,
            backgroundImage: 'radial-gradient(rgba(9, 11, 16, 0.14) 1px, transparent 1px)',
            backgroundSize: '28px 28px'
          }}
        />

        {/* Subtle Spider-Man Cobalt Blue & Crimson Red Corner Ambient Wash */}
        <motion.div
          className="absolute -top-24 left-1/4 w-[820px] h-[520px]"
          style={{
            y: midGlowY,
            background: 'radial-gradient(circle at 40% 25%, rgba(29, 78, 216, 0.045) 0%, rgba(220, 38, 38, 0.03) 45%, transparent 72%)',
          }}
        />
      </div>
    </div>
  );
};

export default React.memo(ProfessionalBackground);
