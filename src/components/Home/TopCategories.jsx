import React, { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import ProductCard from '../Shop/ProductCard';

import judoImg from '../../assets/images/athletes/judo.png';
import boxImg from '../../assets/images/athletes/box.png';
import swimmingImg from '../../assets/images/athletes/swimming.png';

const categories = [
  {
    id: 'judo',
    sport: 'Judo',
    title: 'Discipline & Control',
    img: judoImg,
    products: [
      { name: 'Elite Gi Uniform', price: '15,000', category: 'Judo', img: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800' },
      { name: 'Pro Grappling Belt', price: '3,500', category: 'Judo', img: 'https://images.unsplash.com/photo-1603210185246-b1662978ea37?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8anVkbyUyMGJlbHR8ZW58MHx8MHx8fDA%3D' },
    ]
  },
  {
    id: 'box',
    sport: 'Boxing',
    title: 'Power & Precision',
    img: boxImg,
    products: [
      { name: 'Pro Leather Gloves', price: '12,500', category: 'Boxing', img: 'https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?auto=format&fit=crop&q=80&w=800' },
      { name: 'Speed Wraps', price: '1,500', category: 'Boxing', img: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=800' },
    ]
  },
  {
    id: 'swimming',
    sport: 'Swimming',
    title: 'Endurance & Flow',
    img: swimmingImg,
    products: [
      { name: 'Hydrodynamic Goggles', price: '4,500', category: 'Swimming', img: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&q=80&w=800' },
      { name: 'Performance Cap', price: '2,000', category: 'Swimming', img: 'https://images.unsplash.com/photo-1600965962102-9d260a71890d?auto=format&fit=crop&q=80&w=800' },
    ]
  }
];

const TopCategories = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Measure scroll progress through the 300vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Calculate which step is active
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.33) {
      setActiveIndex(0);
    } else if (latest >= 0.33 && latest < 0.66) {
      setActiveIndex(1);
    } else {
      setActiveIndex(2);
    }
  });

  return (
    // The container is 300vh so it takes 3 screens to scroll through
    <section ref={containerRef} className="relative h-[300vh] bg-[#050505] border-t border-white/10">
      
      {/* Sticky wrapper stays on screen while we scroll through the 300vh */}
      <div className="sticky top-0 w-full h-screen flex flex-col md:flex-row overflow-hidden">
        
        {/* Left Side - Storytelling Athlete Image */}
        <div className="w-full md:w-1/2 h-[40vh] md:h-full relative">
          {/* Gradients to blend the image perfectly into the dark background */}
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 hidden md:block pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] to-transparent z-10 md:hidden pointer-events-none" />
          <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none" />
          
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              className="absolute inset-0 w-full h-full"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: activeIndex === index ? 1 : 0, 
                scale: activeIndex === index ? 1 : 1.05 
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <img 
                src={cat.img} 
                alt={cat.sport} 
                className="w-full h-full object-cover object-center opacity-80" 
              />
            </motion.div>
          ))}
        </div>

        {/* Right Side - Content & Products */}
        <div className="w-full md:w-1/2 h-[60vh] md:h-full flex items-center justify-center relative bg-[#050505]">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              className={`absolute w-full px-6 md:px-12 lg:px-24 flex flex-col justify-center ${
                activeIndex === index ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ 
                opacity: activeIndex === index ? 1 : 0, 
                y: activeIndex === index ? 0 : 30 
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {/* Text / Storytelling Area */}
              <div className="mb-8 md:mb-12">
                <span className="text-xs md:text-sm font-inter tracking-[0.3em] uppercase text-white/50 block mb-2">
                  {cat.sport} Collection
                </span>
                <h2 className="text-4xl md:text-5xl lg:text-7xl font-anton uppercase tracking-wider text-white leading-[0.9]">
                  {cat.title}
                </h2>
              </div>

              {/* Discovery / Products Grid */}
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {cat.products.map((prod, i) => (
                  <ProductCard key={i} name={prod.name} price={prod.price} category={prod.category} img={prod.img} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TopCategories;
