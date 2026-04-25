import React from 'react';
import { Link } from 'react-router-dom';

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);
const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);
const YoutubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
);

const Footer = () => {
  return (
    <footer className="relative w-full min-h-[700px] md:min-h-0 md:h-[550px] flex flex-col justify-end overflow-hidden border-t border-white/5 mt-auto pt-24 md:pt-0">
      {/* Background Image */}
      <img 
        src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=60&w=1920" 
        alt="Footer Background" 
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-30"
      />
      
      {/* Dark Overlay Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] pointer-events-none" />
      <div className="absolute inset-0 bg-black/50 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 pb-8 md:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-12 md:mb-16">
          
          {/* Logo & Slogan */}
          <div className="md:col-span-2">
            <Link to="/" className="text-5xl md:text-7xl font-anton tracking-widest uppercase text-white mb-4 block hover:text-white/80 transition-colors">
              ATHLÉTE
            </Link>
            <p className="text-white/50 text-sm font-inter max-w-sm leading-relaxed">
              Premium sportswear engineered for those who train different and perform better. Built in Algeria, worn worldwide.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-inter text-sm font-bold uppercase tracking-widest mb-6">Explore</h4>
            <ul className="flex flex-col gap-4">
              {[
                { name: 'Home', path: '/' },
                { name: 'Shop', path: '/shop' },
                { name: 'About Us', path: '/about' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-white/60 hover:text-white text-sm font-inter transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-white font-inter text-sm font-bold uppercase tracking-widest mb-6">Connect</h4>
            <ul className="flex flex-col gap-4 mb-8">
              <li>
                <a href="mailto:contact@athlete.dz" className="text-white/60 hover:text-white text-sm font-inter transition-colors">
                  contact@athlete.dz
                </a>
              </li>
              <li>
                <span className="text-white/60 text-sm font-inter">
                  Algiers, Algeria
                </span>
              </li>
            </ul>

            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 hover:bg-white hover:text-black transition-all">
                <InstagramIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 hover:bg-white hover:text-black transition-all">
                <TwitterIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 hover:bg-white hover:text-black transition-all">
                <YoutubeIcon />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs font-inter">
            &copy; {new Date().getFullYear()} ATHLÉTE. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="#" className="text-white/40 hover:text-white text-xs font-inter transition-colors">Privacy Policy</Link>
            <Link to="#" className="text-white/40 hover:text-white text-xs font-inter transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
