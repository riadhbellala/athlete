import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const linksRef = useRef([]);
  const iconsRef = useRef([]);
  const { totalItems, setIsCartOpen } = useCart();
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(navRef.current, { y: -100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 })
      .fromTo(logoRef.current, { opacity: 0, scale: 0.8, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'power3.out' }, "-=0.6")
      .fromTo(linksRef.current, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, "-=0.6")
      .fromTo(iconsRef.current, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, "-=0.4");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <>
      <nav ref={navRef} className="absolute top-0 left-0 w-full z-50 py-8 bg-transparent flex items-center justify-center">
        <div className="w-full px-6 md:px-12 lg:px-16 flex items-center justify-between">
          
          {/* Left Side Links */}
          <div className="hidden md:flex gap-10 items-center w-1/3">
            {[
              { name: 'Home', path: '/' },
              { name: 'Shop', path: '/shop' }
            ].map((item, index) => (
              <Link
                key={item.name}
                to={item.path}
                ref={(el) => (linksRef.current[index] = el)}
                className="text-sm font-medium tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* Center Logo */}
          <div className="flex-1 flex justify-center w-1/3">
            <Link to="/" ref={logoRef} className="text-3xl md:text-4xl lg:text-5xl font-anton tracking-widest uppercase text-white leading-none mix-blend-difference">
              ATHLÉTE
            </Link>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center justify-end gap-6 w-1/3">
            <button ref={(el) => (iconsRef.current[0] = el)} onClick={() => setIsSearchOpen(true)} className="text-white/80 hover:text-white hover:scale-110 transition-all">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button ref={(el) => (iconsRef.current[1] = el)} onClick={() => setIsCartOpen(true)} className="text-white/80 hover:text-white hover:scale-110 transition-all relative">
              <ShoppingBag size={20} strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-white text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
            <button ref={(el) => (iconsRef.current[2] = el)} onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-white/80 hover:text-white hover:scale-110 transition-all">
              <Menu size={24} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }} className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex items-center justify-center px-6">
            <button onClick={() => setIsSearchOpen(false)} className="absolute top-8 right-8 text-white/60 hover:text-white">
              <X size={32} />
            </button>
            <form onSubmit={handleSearch} className="w-full max-w-3xl relative">
              <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="SEARCH GEAR..." autoFocus className="w-full bg-transparent border-b-2 border-white/20 text-4xl md:text-6xl lg:text-7xl font-anton uppercase text-white pb-4 focus:outline-none focus:border-white transition-colors" />
              <button type="submit" className="absolute right-0 bottom-6 text-white hover:text-white/70">
                <Search size={40} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} transition={{ type: "tween", duration: 0.4 }} className="fixed inset-0 z-[70] bg-[#050505] flex flex-col p-8">
            <div className="flex justify-between items-center mb-16">
              <span className="text-2xl font-anton uppercase text-white">Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-white/70">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {[
                { name: 'Home', path: '/' },
                { name: 'Shop', path: '/shop' },
                { name: 'About', path: '/about' }
              ].map((item) => (
                <Link key={item.name} to={item.path} onClick={() => setIsMobileMenuOpen(false)} className="text-5xl font-anton uppercase text-white/80 hover:text-white transition-colors">
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
