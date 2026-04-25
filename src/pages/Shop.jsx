import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/Shop/ProductCard';
import DUMMY_PRODUCTS from '../data/products.json';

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
