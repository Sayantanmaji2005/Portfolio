import { useEffect, useRef } from 'react';

const MouseGlow = () => {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    let mouseX = -1000;
    let mouseY = -1000;
    let glowX = -1000;
    let glowY = -1000;
    let animationFrameId = 0;
    let running = false;

    const updateGlowPosition = () => {
      const dx = mouseX - glowX;
      const dy = mouseY - glowY;
      glowX += dx * 0.12;
      glowY += dy * 0.12;

      glow.style.transform = `translate3d(${(glowX - 225).toFixed(1)}px, ${(glowY - 225).toFixed(1)}px, 0)`;

      if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) {
        animationFrameId = requestAnimationFrame(updateGlowPosition);
      } else {
        running = false;
      }
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!running) {
        running = true;
        animationFrameId = requestAnimationFrame(updateGlowPosition);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed top-0 left-0 w-[450px] h-[450px] rounded-full z-[1] hidden md:block"
      style={{
        background:
          'radial-gradient(circle, rgba(6,182,212,0.12) 0%, rgba(124,58,237,0.07) 40%, transparent 70%)',
        transform: 'translate3d(-1000px, -1000px, 0)',
        willChange: 'transform',
      }}
    />
  );
};

export default MouseGlow;
