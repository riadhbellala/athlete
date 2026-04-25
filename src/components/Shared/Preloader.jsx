import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const Preloader = ({ onComplete }) => {
  useEffect(() => {
    // Hold the preloader for 2.8 seconds
    const timer = setTimeout(() => {
      onComplete();
    }, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center"
      initial={{ y: 0 }}
      exit={{ 
        y: '-100%', 
        transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } 
      }}
    >
      <div className="overflow-hidden">
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
          exit={{ y: '-100%', transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
          className="text-white/60 font-inter tracking-[0.4em] text-sm md:text-base uppercase mb-6 text-center"
        >
          Welcome to
        </motion.div>
      </div>
      <div className="overflow-hidden px-4">
        <motion.h1
          className="text-6xl md:text-8xl lg:text-[10rem] font-anton uppercase text-white tracking-widest leading-none text-center"
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
          exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.1 } }}
        >
          ATHLÉTE
        </motion.h1>
      </div>
    </motion.div>
  );
};

export default Preloader;
