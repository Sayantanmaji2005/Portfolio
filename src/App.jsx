import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import ProfessionalBackground from './components/ProfessionalBackground';
import MouseGlow from './components/MouseGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Experience from './components/Experience';
import Terminal from './components/Terminal';
import Projects from './components/Projects';
import VisualGallery from './components/VisualGallery';
import Github from './components/Github';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

function App() {
  const [loading, setLoading] = useState(true);
  const [mainMounted, setMainMounted] = useState(false);
  const [isSplitting, setIsSplitting] = useState(false);

  // Smooth lightweight top scroll progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Lock page scroll smoothly while fullscreen preloader stages run
  useEffect(() => {
    if (!loading) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = orig;
    };
  }, [loading]);

  return (
    <>
      {/* Preloader Sequence (Stage 1: Name -> Stage 2: Train -> Stage 3: Diagonal Corner Split) */}
      {loading && (
        <LoadingScreen
          onPrepareMain={() => setMainMounted(true)}
          onStartSplit={() => setIsSplitting(true)}
          onComplete={() => setLoading(false)}
        />
      )}

      {/* Main Content View (Mounts underneath before split, scales forward smoothly to full screen as cut opens) */}
      {mainMounted && (
        <div
          className={`relative min-h-screen text-textPrimary selection:bg-red-500/20 ${
            loading ? (isSplitting ? 'main-reveal-forward' : 'opacity-0 pointer-events-none') : ''
          }`}
        >
          {/* Top Sticky Scroll Progress Bar (Spider-Man 2D Accent) */}
          <motion.div
            className="fixed top-0 left-0 right-0 h-[3.5px] bg-gradient-to-r from-[#DC2626] via-[#1D4ED8] to-[#090B10] z-50 origin-left pointer-events-none"
            style={{
              scaleX,
              boxShadow: '0 1px 8px rgba(220, 38, 38, 0.45)',
            }}
          />

          {/* Lightweight High-Performance Professional Background */}
          <ProfessionalBackground />

          {/* Dynamic mouse-following radial overlay spotlight */}
          <MouseGlow />

          {/* Navigation Bar */}
          <Navbar />

          {/* Main Structured Sections */}
          <main className="relative z-10 space-y-12 sm:space-y-20">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Education />
            <Projects />
            <VisualGallery />
            <Terminal />
            <Github />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />

          <Chatbot />
        </div>
      )}
    </>
  );
}

export default App;
