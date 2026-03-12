import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

// We will keep the data right here so the page works instantly!
const stonesData = [
  {
    id: 'marble-demo',
    name: 'Marble',
    category: 'Dolomite',
    color: 'Black',
    application: 'Exterior',
    img: 'https://images.unsplash.com/photo-1620021305456-5561b36bc175?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'onyx-demo',
    name: 'Onyx',
    category: 'Marble',
    color: 'White',
    application: 'Interior',
    img: 'https://images.unsplash.com/photo-1615529143586-7b8ecdf11102?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'dolomite-demo',
    name: 'Dolomite',
    category: 'Dolomite',
    color: 'White',
    application: 'Interior',
    img: 'https://images.unsplash.com/photo-1598331668826-20cecb598211?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'red-marble',
    name: 'Red Alicante',
    category: 'Marble',
    color: 'Red',
    application: 'Interior',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop'
  }
];

export default function Explore() {
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Simple filtering logic
  const filteredStones = activeCategory === 'All' 
    ? stonesData 
    : stonesData.filter(stone => stone.category === activeCategory);

  return (
    <div className="w-full bg-[#fcfcfc] pt-32 pb-24 min-h-screen">
      
      {/* 1. PAGE HEADER */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-serif text-[#1a1a1a] mb-4"
        >
          Explore Our Stones
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-2 text-sm font-sans text-gray-500"
        >
          <Link to="/" className="hover:text-[#c5a059] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#1a1a1a]">Explore Our Stones</span>
        </motion.div>
      </section>

      {/* 2. MAIN CATALOG LAYOUT */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* SIDEBAR FILTERS */}
          <motion.aside 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/4 pr-0 lg:pr-8"
          >
            {/* Search Bar */}
            <div className="mb-10 relative">
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full border-b border-gray-300 py-3 bg-transparent font-sans text-sm focus:outline-none focus:border-[#c5a059] transition-colors"
              />
              <svg className="w-4 h-4 absolute right-2 top-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Categories */}
            <div className="mb-10">
              <h3 className="font-sans font-semibold text-sm tracking-widest uppercase text-[#1a1a1a] mb-6 border-b border-gray-200 pb-2">
                Categories
              </h3>
              <ul className="space-y-3 font-sans text-sm text-gray-600">
                {['Dolomite', 'Marble'].map(cat => (
                  <li key={cat} className="flex justify-between items-center group cursor-pointer" onClick={() => setActiveCategory(cat)}>
                    <span className={`group-hover:text-[#c5a059] transition-colors ${activeCategory === cat ? 'text-[#c5a059] font-medium' : ''}`}>{cat}</span>
                    <span className="text-gray-400 text-xs">(1)</span>
                  </li>
                ))}
              </ul>
              {/* Reset Filter Button */}
              {activeCategory !== 'All' && (
                <button onClick={() => setActiveCategory('All')} className="mt-4 text-xs text-[#c5a059] hover:underline">
                  Clear Filters
                </button>
              )}
            </div>

            {/* Colors */}
            <div className="mb-10">
              <h3 className="font-sans font-semibold text-sm tracking-widest uppercase text-[#1a1a1a] mb-6 border-b border-gray-200 pb-2">
                Color
              </h3>
              <ul className="space-y-3 font-sans text-sm text-gray-600">
                {['Black', 'Red', 'White'].map(color => (
                  <li key={color} className="flex justify-between items-center group cursor-pointer">
                    <span className="group-hover:text-[#c5a059] transition-colors">{color}</span>
                    <span className="text-gray-400 text-xs">({color === 'Black' ? '2' : '1'})</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Application */}
            <div className="mb-10">
              <h3 className="font-sans font-semibold text-sm tracking-widest uppercase text-[#1a1a1a] mb-6 border-b border-gray-200 pb-2">
                Application
              </h3>
              <ul className="space-y-3 font-sans text-sm text-gray-600">
                {['Exterior', 'Interior'].map(app => (
                  <li key={app} className="flex justify-between items-center group cursor-pointer">
                    <span className="group-hover:text-[#c5a059] transition-colors">{app}</span>
                    <span className="text-gray-400 text-xs">(1)</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Product Tags */}
            <div className="mb-10">
              <h3 className="font-sans font-semibold text-sm tracking-widest uppercase text-[#1a1a1a] mb-6 border-b border-gray-200 pb-2">
                Product Tags
              </h3>
              {/* Tag placeholder area based on video */}
            </div>
          </motion.aside>

          {/* PRODUCT GRID SECTION */}
          <div className="w-full lg:w-3/4">
            
            {/* Top Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8 pb-4 border-b border-gray-100">
              <p className="font-sans text-sm text-gray-500 mb-4 sm:mb-0">
                Showing {filteredStones.length > 1 ? `all ${filteredStones.length} results` : 'the single result'}
              </p>
              <select className="bg-transparent border border-gray-200 text-sm font-sans text-gray-600 py-2 px-4 focus:outline-none focus:border-[#c5a059] cursor-pointer">
                <option>Default sorting</option>
                <option>Sort by popularity</option>
                <option>Sort by latest</option>
              </select>
            </div>

            {/* The Grid */}
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <AnimatePresence>
                {filteredStones.map((stone, index) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    key={stone.id}
                    className="group relative flex flex-col items-center"
                  >
                    {/* Image Container with Hover Effects */}
                    <Link to={`/explore/${stone.id}`} className="w-full overflow-hidden bg-gray-100 mb-4 relative cursor-pointer block">
                      <img 
                        src={stone.img} 
                        alt={stone.name} 
                        className="w-full h-[350px] md:h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      
                      {/* Hover Overlay Button */}
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="bg-white text-[#1a1a1a] font-sans text-xs font-semibold tracking-widest uppercase px-8 py-3 shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                          Read more
                        </span>
                      </div>
                    </Link>

                    {/* Product Info */}
                    <div className="text-center w-full">
                      <Link to={`/explore/${stone.id}`}>
                        <h2 className="font-serif text-2xl text-[#1a1a1a] hover:text-[#c5a059] transition-colors mb-1">
                          {stone.name}
                        </h2>
                      </Link>
                      <p className="font-sans text-xs text-gray-400 uppercase tracking-widest">
                        {stone.category}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
}