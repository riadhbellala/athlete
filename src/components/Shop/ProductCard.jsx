import React from 'react';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ id, name, price, category, img }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id: id || name, name, price, category, img });
  };

  return (
    <div className="group cursor-pointer flex flex-col">
      <div className="w-full aspect-[4/5] bg-[#0A0A0A] relative overflow-hidden rounded-sm mb-4 border border-white/5">
        {/* Product Image */}
        <img 
          src={img} 
          alt={name} 
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
        />
        
        {/* Hover Overlay with Quick Add CTA */}
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors duration-500 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100">
           <button 
             onClick={handleAddToCart}
             className="bg-white text-black text-[10px] md:text-xs font-bold uppercase tracking-widest px-6 py-3 hover:bg-gray-200 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-500 cursor-pointer"
           >
              Quick Add
           </button>
        </div>
        
        {/* Badge */}
        <div className="absolute top-4 left-4 bg-white text-black text-[10px] font-bold px-2 py-1 uppercase tracking-wider shadow-lg">
          New
        </div>
      </div>
      
      <div className="flex justify-between items-start gap-4">
        <div>
          <p className="text-white/40 text-[10px] md:text-xs font-inter uppercase tracking-widest mb-1">
            {category}
          </p>
          <h3 className="text-white font-inter text-sm md:text-base font-medium leading-tight group-hover:text-white/70 transition-colors">
            {name}
          </h3>
        </div>
        <p className="text-white font-inter text-sm md:text-base font-medium whitespace-nowrap">
          {price} DZD
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
