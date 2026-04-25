import React from 'react';

import nike from '../../assets/icons/brand-logos/nike.svg';
import adidas from '../../assets/icons/brand-logos/adidas.svg';
import puma from '../../assets/icons/brand-logos/puma.svg';
import mizuno from '../../assets/icons/brand-logos/mizuno-2.svg';

const brandLogos = [
  { name: 'Nike', src: nike },
  { name: 'Adidas', src: adidas },
  { name: 'Puma', src: puma },
  { name: 'Mizuno', src: mizuno }
];

// Repeat many times to ensure it spans across even ultra-wide screens 
// and cleanly translates -50% for the infinite seamless loop
const base = [...brandLogos, ...brandLogos, ...brandLogos];
const marqueeItems = [...base, ...base];

const TopBrands = () => {
  return (
    <div className="absolute bottom-0 left-0 w-full py-6 overflow-hidden bg-black/40 backdrop-blur-sm border-t border-white/5 z-30 pointer-events-auto">
      
      {/* Decorative gradient masks for fading the edges into darkness */}
      <div className="absolute inset-y-0 left-0 w-24 md:w-64 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 md:w-64 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

      {/* Marquee track */}
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] items-center">
        {marqueeItems.map((brand, index) => (
          <div 
            key={index} 
            className="flex items-center justify-center px-12 md:px-24 group cursor-pointer"
          >
            {/* 
              Using brightness-0 and invert makes any colored or black SVG turn completely white.
              This guarantees a unified monochrome look regardless of the original SVG color.
            */}
            <img 
              src={brand.src} 
              alt={brand.name} 
              className="h-6 md:h-8 lg:h-10 w-auto opacity-30 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-110 brightness-0 invert object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopBrands;
