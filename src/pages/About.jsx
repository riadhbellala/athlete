import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-24 bg-[#050505] text-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-anton uppercase tracking-widest mb-8">About Athléte</h1>
        
        <div className="relative w-full aspect-video mb-12 overflow-hidden rounded-sm">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=60&w=1920" 
            alt="Athléte Manifesto" 
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/20 to-transparent"></div>
        </div>

        <div className="font-inter space-y-8 text-white/70 text-lg leading-relaxed">
          <p>
            <strong className="text-white">ATHLÉTE</strong> was born in Algeria with a singular vision: to create premium, high-performance sportswear that rivals the world's leading brands, but speaks directly to our own athletes.
          </p>
          <p>
            We believe that discipline, power, and endurance are universal, but the gear you wear should feel personal. From the judo tatami to the boxing ring, and the swimming pool to the streets, we engineer our products to withstand the harshest training conditions while maintaining a sleek, minimal, and uncompromising aesthetic.
          </p>
          <p>
            This isn't just about clothing. It's about a mindset. It's for those who train different and perform better. Welcome to the new standard of sportswear.
          </p>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex gap-6">
          <div className="flex-1">
            <h3 className="font-anton uppercase tracking-widest text-xl mb-2">Designed In</h3>
            <p className="font-inter text-white/50 text-sm">Algiers, Algeria</p>
          </div>
          <div className="flex-1">
            <h3 className="font-anton uppercase tracking-widest text-xl mb-2">Quality</h3>
            <p className="font-inter text-white/50 text-sm">Uncompromising</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
