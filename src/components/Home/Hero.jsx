import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TopBrands from './TopBrands';

import boxImg from '../../assets/images/athletes/box.png';
import footballImg from '../../assets/images/athletes/football.png';
import judoImg from '../../assets/images/athletes/judo.png';
import swimmingImg from '../../assets/images/athletes/swimming.png';

const sports = [
  { id: 'football', name: 'Football', img: footballImg },
  { id: 'box', name: 'Boxing', img: boxImg },
  { id: 'judo', name: 'Judo', img: judoImg },
  { id: 'swimming', name: 'Swimming', img: swimmingImg },
];

const Hero = () => {
  const [activeSport, setActiveSport] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // Automatically cycle photos if the user isn't hovering
  useEffect(() => {
    if (isHovering) return;

    const interval = setInterval(() => {
      setActiveSport((prev) => (prev + 1) % sports.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [isHovering]);

  return (
    <div 
      className="relative w-full h-screen overflow-hidden bg-[#050505]"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      
      {/* Background Images with Crossfade & Slow Scale */}
      {sports.map((sport, index) => (
        <motion.div
          key={sport.id}
          className="absolute inset-0 w-full h-full pointer-events-none"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ 
            opacity: activeSport === index ? 1 : 0, 
            scale: activeSport === index ? 1 : 1.05 
          }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <img 
            src={sport.img} 
            alt={sport.name}
            className="w-full h-full object-cover object-center opacity-60 md:opacity-80"
          />
        </motion.div>
      ))}

      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#050505]/60 pointer-events-none" />
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />

      {/* Invisible Hover Zones (4 Columns) */}
      <div className="absolute inset-0 z-20 flex">
        {sports.map((_, index) => (
          <div 
            key={index}
            className="h-full flex-1 cursor-crosshair"
            onMouseEnter={() => setActiveSport(index)}
          />
        ))}
      </div>

      {/* Center Typography */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none px-4 text-center mt-6">
        <div className="overflow-hidden">
          <motion.h1 
            className="text-6xl md:text-8xl lg:text-[10rem] font-anton uppercase tracking-wider text-white leading-[0.85]"
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
          >
            TRAIN DIFFERENT.
          </motion.h1>
        </div>
        <div className="overflow-hidden pb-4">
          <motion.h1 
            className="text-6xl md:text-8xl lg:text-[10rem] font-anton uppercase tracking-wider leading-[0.85] text-stroke text-transparent"
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
          >
            PERFORM BETTER.
          </motion.h1>
        </div>
      </div>



      {/* Integrated Brands Loop at the absolute bottom */}
      <TopBrands />

    </div>
  );
};

export default Hero;
