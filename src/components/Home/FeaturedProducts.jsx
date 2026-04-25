import React from 'react';
import ProductCard from '../Shop/ProductCard';

const featured = [
  { name: 'Pro Training Shoes', price: '18,500', category: 'Footwear', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800' }, // Red shoe
  { name: 'Judo Gi Uniform', price: '15,000', category: 'Judo', img: 'https://images.unsplash.com/photo-1678804481549-91d137d0e70b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8anVkbyUyMGtpbW9ub3xlbnwwfHwwfHx8MA%3D%3D' }, // Judo Gi
  { name: 'Heavy Duty Gym Bag', price: '9,500', category: 'Accessories', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800' }, // Black backpack
  { name: 'Agility Hurdles', price: '6,000', category: 'Equipment', img: 'https://images.unsplash.com/photo-1542278668-c391a665fe2e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YWdpbGl0eSUyMGh1cmRsZXN8ZW58MHx8MHx8fDA%3D' }, // Track hurdles
  { name: 'Performance Shorts', price: '3,800', category: 'Apparel', img: 'https://plus.unsplash.com/premium_photo-1747854479608-e74dcb6356fa?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHNob3J0cyUyMHNwb3J0fGVufDB8fDB8fHww' }, // Running shorts
  { name: 'Recovery Foam Roller', price: '2,500', category: 'Recovery', img: 'https://images.unsplash.com/photo-1600881333168-2ef49b341f30?auto=format&fit=crop&q=80&w=800' }, // Foam roller
  { name: 'Elite Speed Rope', price: '1,800', category: 'Equipment', img: 'https://images.unsplash.com/photo-1520334298038-4182dac472e8?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZWxpdGUlMjBzcGVlZCUyMHJvcGV8ZW58MHx8MHx8fDA%3D' }, // Jump rope
  { name: 'Hydration Flask 1L', price: '3,000', category: 'Accessories', img: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800' }, // Water bottle
];

const FeaturedProducts = () => {
  return (
    <section className="w-full bg-[#050505] py-24 px-6 md:px-12 lg:px-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-xs md:text-sm font-inter tracking-[0.3em] uppercase text-white/50 block mb-2">
              Gear Up
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-anton uppercase tracking-wider text-white">
              Featured Products
            </h2>
          </div>
          <button className="hidden md:block text-sm font-inter uppercase tracking-widest text-white border-b border-white pb-1 hover:text-white/70 hover:border-white/70 transition-colors">
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 lg:gap-10">
          {featured.map((prod, i) => (
            <ProductCard key={i} name={prod.name} price={prod.price} category={prod.category} img={prod.img} />
          ))}
        </div>
        
        <button className="md:hidden mt-10 w-full border border-white/20 py-4 text-sm font-inter uppercase tracking-widest text-white hover:bg-white hover:text-black transition-colors">
          View All Products
        </button>
      </div>
    </section>
  );
};

export default FeaturedProducts;
