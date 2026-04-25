import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/Shop/ProductCard';

const DUMMY_PRODUCTS = [
  { id: 1, name: 'Elite Gi Uniform', price: '15,000', category: 'Judo', img: 'https://images.unsplash.com/photo-1678804481549-91d137d0e70b?w=900' },
  { id: 2, name: 'Pro Grappling Belt', price: '3,500', category: 'Judo', img: 'https://images.unsplash.com/photo-1526506114642-54b2d1c1491c?w=900' },
  { id: 3, name: 'Pro Leather Gloves', price: '12,500', category: 'Boxing', img: 'https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?w=900' },
  { id: 4, name: 'Speed Wraps', price: '1,500', category: 'Boxing', img: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=900' },
  { id: 5, name: 'Hydrodynamic Goggles', price: '4,500', category: 'Swimming', img: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=900' },
  { id: 6, name: 'Performance Cap', price: '2,000', category: 'Swimming', img: 'https://images.unsplash.com/photo-1600965962102-9d260a71890d?w=900' },
  { id: 7, name: 'Pro Training Shoes', price: '18,500', category: 'Footwear', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900' },
  { id: 8, name: 'Compression Top', price: '4,200', category: 'Apparel', img: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=900' },
  { id: 9, name: 'Heavy Duty Gym Bag', price: '9,500', category: 'Accessories', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900' },
  { id: 10, name: 'Agility Hurdles', price: '6,000', category: 'Equipment', img: 'https://images.unsplash.com/photo-1542278668-c391a665fe2e?w=900' },
  { id: 11, name: 'Performance Shorts', price: '3,800', category: 'Apparel', img: 'https://plus.unsplash.com/premium_photo-1747854479608-e74dcb6356fa?w=900' },
  { id: 12, name: 'Recovery Foam Roller', price: '2,500', category: 'Recovery', img: 'https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=900' },
];

const CATEGORIES = ['All', 'Judo', 'Boxing', 'Swimming', 'Apparel', 'Footwear', 'Equipment', 'Accessories'];

const Shop = () => {
  const [searchParams] = useSearchParams();
  const searchParam = searchParams.get('search') || '';

  const [activeFilter, setActiveFilter] = useState('All');
  const [sortOption, setSortOption] = useState('featured');

  useEffect(() => {
    if (searchParam) setActiveFilter('All');
  }, [searchParam]);

  let filteredProducts = DUMMY_PRODUCTS.filter(p => {
    const matchesCategory = activeFilter === 'All' || p.category === activeFilter;
    const matchesSearch = p.name.toLowerCase().includes(searchParam.toLowerCase()) || p.category.toLowerCase().includes(searchParam.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Parse prices for sorting
  filteredProducts.sort((a, b) => {
    if (sortOption === 'price-low') {
      return parseFloat(a.price.replace(/,/g, '')) - parseFloat(b.price.replace(/,/g, ''));
    } else if (sortOption === 'price-high') {
      return parseFloat(b.price.replace(/,/g, '')) - parseFloat(a.price.replace(/,/g, ''));
    }
    return 0; // featured / default
  });

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto min-h-screen">
      
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-5xl md:text-7xl font-anton uppercase tracking-wider text-white mb-4">
          {searchParam ? `Search: ${searchParam}` : 'The Shop'}
        </h1>
        <p className="text-white/50 font-inter max-w-2xl">
          {searchParam ? `Showing results for "${searchParam}"` : 'Premium athletic gear engineered for maximum performance. Browse our complete collection.'}
        </p>
      </div>

      {/* Controls: Filters & Sort */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 border-y border-white/10 py-6">
        
        {/* Filter Scrollable Row */}
        <div className="flex gap-4 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
          {CATEGORIES.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`whitespace-nowrap px-6 py-2 rounded-full border text-xs font-inter uppercase tracking-widest transition-colors ${
                activeFilter === cat 
                  ? 'bg-white text-black border-white' 
                  : 'bg-transparent text-white/60 border-white/20 hover:border-white/60 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-white/40 text-xs font-inter uppercase tracking-widest">Sort By:</span>
          <select 
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="bg-transparent border-b border-white/20 text-white text-sm font-inter pb-1 focus:outline-none focus:border-white uppercase tracking-wider cursor-pointer"
          >
            <option value="featured" className="bg-[#050505]">Featured</option>
            <option value="price-low" className="bg-[#050505]">Price: Low to High</option>
            <option value="price-high" className="bg-[#050505]">Price: High to Low</option>
          </select>
        </div>
        
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8 lg:gap-10">
          {filteredProducts.map(prod => (
            <ProductCard 
              key={prod.id}
              id={prod.id}
              name={prod.name}
              price={prod.price}
              category={prod.category}
              img={prod.img}
            />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <p className="text-white/40 font-inter">No products found in this category.</p>
        </div>
      )}

    </div>
  );
};

export default Shop;
