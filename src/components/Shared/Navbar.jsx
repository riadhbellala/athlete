import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, Menu } from 'lucide-react';
import gsap from 'gsap';

const Navbar = () => {
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const linksRef = useRef([]);
  const iconsRef = useRef([]);

  useEffect(() => {
    // Initial entrance animations
    const tl = gsap.timeline();
    
    tl.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
    )
    .fromTo(
      logoRef.current,
      { opacity: 0, scale: 0.8, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      "-=0.6"
    )
    .fromTo(
      linksRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
      "-=0.6"
    )
    .fromTo(
      iconsRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
      "-=0.4"
    );

  }, []);

  return (
    <nav
      ref={navRef}
      className="absolute top-0 left-0 w-full z-50 py-8 bg-transparent flex items-center justify-center"
    >
      <div className="w-full px-6 md:px-12 lg:px-16 flex items-center justify-between">
        
        {/* Left Side Links */}
        <div className="hidden md:flex gap-10 items-center w-1/3">
          {['Shop', 'Campaigns', 'Journal'].map((item, index) => (
            <Link
              key={item}
              to={item === 'Shop' ? '/shop' : '#'}
              ref={(el) => (linksRef.current[index] = el)}
              className="text-sm font-medium tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Center Logo */}
        <div className="flex-1 flex justify-center w-1/3">
          <Link 
            to="/" 
            ref={logoRef}
            className="text-3xl md:text-4xl lg:text-5xl font-anton tracking-widest uppercase text-white leading-none mix-blend-difference"
          >
            ATHLÉTE
          </Link>
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center justify-end gap-6 w-1/3">
          <button 
            ref={(el) => (iconsRef.current[0] = el)}
            className="text-white/80 hover:text-white hover:scale-110 transition-all"
          >
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button 
            ref={(el) => (iconsRef.current[1] = el)}
            className="text-white/80 hover:text-white hover:scale-110 transition-all relative"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -top-1.5 -right-1.5 bg-white text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
              0
            </span>
          </button>
          <button 
            ref={(el) => (iconsRef.current[2] = el)}
            className="md:hidden text-white/80 hover:text-white hover:scale-110 transition-all"
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
