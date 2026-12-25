import React from 'react';

/**
 * Ultra-High Performance Static Crisp White Atmosphere (Zero Mobile Scroll Flicker)
 */
const ProfessionalBackground = () => {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-[-1] bg-white"
      style={{ transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}
    >
      {/* Crisp Architectural Micro-Dot Grid */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: 'radial-gradient(rgba(9, 11, 16, 0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Subtle Spider-Man Cobalt Blue & Crimson Red Ambient Wash */}
      <div
        className="hidden sm:block absolute -top-24 left-1/4 w-[820px] h-[520px]"
        style={{
          background:
            'radial-gradient(circle at 40% 25%, rgba(29, 78, 216, 0.045) 0%, rgba(220, 38, 38, 0.03) 45%, transparent 72%)',
        }}
      />
    </div>
  );
};

export default React.memo(ProfessionalBackground);
