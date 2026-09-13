import { useCart } from '../../context/CartContext';
import { ShoppingBag } from 'lucide-react';

const ProductCard = ({ id, name, price, category, img }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id: id || name, name, price, category, img });
  };

  return (
    <div 
      className="group cursor-pointer flex flex-col transition-all duration-500"
      onClick={handleAddToCart}
    >
      <div className="w-full aspect-[4/5] bg-[#0A0A0A] relative overflow-hidden rounded-xl mb-4 border border-white/5 group-hover:border-white/20 transition-all duration-500 shadow-lg group-hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]">
        {/* Product Image */}
        <img 
          src={img} 
          alt={name} 
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
        />
        
        {/* Hover Overlay with Quick Add CTA (Desktop) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 hidden md:flex">
           <button 
             onClick={handleAddToCart}
             className="bg-white text-black text-[10px] md:text-xs font-bold uppercase tracking-widest px-8 py-3 rounded-full hover:scale-105 transition-transform transform translate-y-4 group-hover:translate-y-0 duration-500 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
           >
              Quick Add
           </button>
        </div>

        {/* Mobile Quick Add Icon (Always visible on mobile) */}
        <div className="md:hidden absolute bottom-3 right-3 bg-white/10 backdrop-blur-md p-2.5 rounded-full border border-white/20 text-white shadow-lg flex items-center justify-center">
          <ShoppingBag size={16} strokeWidth={2} />
        </div>
        
        {/* Badge */}
        <div className="absolute top-3 left-3 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[9px] font-bold px-3 py-1.5 uppercase tracking-widest rounded-full shadow-lg">
          New
        </div>
      </div>
      
      <div className="flex justify-between items-start gap-4 px-1">
        <div>
          <p className="text-white/40 text-[10px] md:text-xs font-inter uppercase tracking-widest mb-1.5">
            {category}
          </p>
          <h3 className="text-white font-inter text-sm md:text-base font-medium leading-tight group-hover:text-white/80 transition-colors">
            {name}
          </h3>
        </div>
        <p className="text-white font-inter text-sm md:text-base font-bold whitespace-nowrap">
          {price} <span className="text-[10px] text-white/50 font-normal">DZD</span>
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
