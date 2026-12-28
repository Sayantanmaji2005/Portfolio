import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    const toggleVisibility = () => {
      const next = window.scrollY > 300;
      setIsVisible((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          onClick={scrollToTop}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] z-50 cursor-pointer overflow-hidden group"
          style={{ background: 'linear-gradient(135deg, #2563EB, #8B5CF6)', backdropFilter: 'blur(10px)' }}
          initial={{ opacity: 0, y: 50, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 50, x: '-50%' }}
          transition={{ duration: 0.3 }}
          aria-label="Scroll to top"
        >
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          <FiArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          <span>Top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTopButton;