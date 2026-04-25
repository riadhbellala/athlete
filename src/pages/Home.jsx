import React from 'react';
import Hero from '../components/Home/Hero';
import TopCategories from '../components/Home/TopCategories';
import FeaturedProducts from '../components/Home/FeaturedProducts';
import BrandShowcase from '../components/Home/BrandShowcase';

const Home = () => {
  return (
    <div className="min-h-screen bg-[#050505]">
      <Hero />
      <TopCategories />
      <FeaturedProducts />
      <BrandShowcase />
    </div>
  );
};

export default Home;
