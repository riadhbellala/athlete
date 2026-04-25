import React from 'react';

const brands = [
  { name: 'Nike', img: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=800' },
  { name: 'Adidas', img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800' },
  { name: 'Puma', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800' },
  { name: 'Mizuno', img: 'https://images.unsplash.com/photo-1565992441121-4367c2967103?auto=format&fit=crop&q=80&w=800' },
];

const BrandShowcase = () => {
  return (
    <section className="w-full bg-[#050505] py-24 px-6 md:px-12 lg:px-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <span className="text-xs md:text-sm font-inter tracking-[0.3em] uppercase text-white/50 block mb-2">
            The Best Only
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-anton uppercase tracking-wider text-white">
            Shop By Brand
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {brands.map((brand, i) => (
            <div 
              key={i} 
              className="group relative aspect-[4/5] overflow-hidden cursor-pointer bg-[#0A0A0A] rounded-sm border border-white/5"
            >
              {/* Background Athlete Texture/Image */}
              <img 
                src={brand.img} 
                alt={brand.name} 
                className="w-full h-full object-cover object-center opacity-50 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
              
              {/* Overlay Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end items-center">
                <h3 className="text-3xl md:text-4xl font-anton uppercase tracking-widest text-white group-hover:-translate-y-2 transition-transform duration-500">
                  {brand.name}
                </h3>
                <div className="overflow-hidden mt-2 absolute bottom-4">
                  <span className="block text-xs font-inter uppercase tracking-[0.2em] text-white/70 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    Explore Collection
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandShowcase;
