import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function StoneDetail() {
  const { slug } = useParams();
  const [activeTab, setActiveTab] = useState('description');

  // TEMPORARY DATA: Hardcoded based exactly on the video to prevent crashes.
  // Once we build stonesData.js, this will dynamically load based on the URL slug!
  const stone = {
    name: "Marble",
    category: "Dolomite",
    demoText: "Demo",
    image: "https://images.unsplash.com/photo-1620021305456-5561b36bc175?q=80&w=1200&auto=format&fit=crop",
    specs: {
      color: "Black",
      application: "Exterior"
    }
  };

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  return (
    <div className="w-full bg-white pt-32 pb-24 min-h-screen">
      
      {/* 1. BREADCRUMBS */}
      <div className="max-w-[90rem] mx-auto px-6 md:px-12 mb-12">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-2 text-sm font-sans text-gray-500 tracking-wide"
        >
          <Link to="/" className="hover:text-[#c5a059] transition-colors">Home</Link>
          <span>/</span>
          <Link to="/explore" className="hover:text-[#c5a059] transition-colors">Explore Our Stones</Link>
          <span>/</span>
          <Link to="/explore" className="hover:text-[#c5a059] transition-colors">{stone.category}</Link>
          <span>/</span>
          <span className="text-[#1a1a1a]">{stone.name}</span>
        </motion.div>
      </div>

      {/* 2. MAIN PRODUCT SECTION */}
      <div className="max-w-[90rem] mx-auto px-6 md:px-12 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left: Product Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}
            className="relative w-full aspect-square bg-[#f9f9f9] overflow-hidden group border border-gray-100"
          >
            <img 
              src={stone.image} 
              alt={stone.name} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Elegant expand icon overlay (like the small box in the video) */}
            <div className="absolute bottom-6 right-6 w-10 h-10 bg-white shadow-lg flex items-center justify-center cursor-pointer hover:bg-[#c5a059] hover:text-white transition-colors duration-300 text-gray-500">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
              </svg>
            </div>
          </motion.div>

          {/* Right: Product Details */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col pt-8"
          >
            <h1 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] mb-8">{stone.name}</h1>
            
            <div className="space-y-6">
              <p className="text-gray-600 font-sans text-lg">{stone.demoText}</p>
              
              <div className="flex items-center gap-2 text-sm font-sans pt-4">
                <span className="text-gray-900 font-semibold">Category:</span>
                <span className="text-[#c5a059] hover:underline cursor-pointer">{stone.category}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 3. TABS SECTION (Description & Additional Info) */}
      <div className="max-w-4xl mx-auto px-6 mb-32">
        {/* Tab Headers */}
        <div className="flex justify-center items-center gap-8 md:gap-16 border-b border-gray-200 mb-10">
          {['description', 'additional information'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm md:text-base font-serif tracking-wide capitalize relative transition-colors duration-300 ${
                activeTab === tab ? 'text-[#c5a059]' : 'text-gray-400 hover:text-[#1a1a1a]'
              }`}
            >
              {tab === 'description' ? 'Description' : 'Additional information'}
              {/* Animated active underline */}
              {activeTab === tab && (
                <motion.div 
                  layoutId="activeTab" 
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#c5a059]"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[150px]">
          <AnimatePresence mode="wait">
            {activeTab === 'description' ? (
              <motion.div
                key="desc"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
                className="text-gray-600 font-sans leading-relaxed text-center"
              >
                {stone.demoText}
              </motion.div>
            ) : (
              <motion.div
                key="info"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
                className="w-full max-w-2xl mx-auto border border-gray-100"
              >
                <div className="flex border-b border-gray-100">
                  <div className="w-1/3 bg-[#f9f9f9] p-4 font-serif text-[#1a1a1a] border-r border-gray-100">color</div>
                  <div className="w-2/3 p-4 font-sans text-gray-600">{stone.specs.color}</div>
                </div>
                <div className="flex">
                  <div className="w-1/3 bg-[#f9f9f9] p-4 font-serif text-[#1a1a1a] border-r border-gray-100">Application</div>
                  <div className="w-2/3 p-4 font-sans text-gray-600">{stone.specs.application}</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 4. RECENTLY VIEWED PRODUCTS */}
      <div className="max-w-[90rem] mx-auto px-6 md:px-12 border-t border-gray-200 pt-20">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
          className="text-center mb-12"
        >
          <h2 className="text-2xl font-serif text-[#1a1a1a]">Recently Viewed Products</h2>
        </motion.div>
        
        {/* Placeholder grid for recently viewed items to make it look complete */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: "Onyx", img: "https://images.unsplash.com/photo-1615529143586-7b8ecdf11102?q=80&w=600&auto=format&fit=crop" },
            { name: "Dolomite", img: "https://images.unsplash.com/photo-1598331668826-20cecb598211?q=80&w=600&auto=format&fit=crop" }
          ].map((item, i) => (
            <motion.div 
              key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-square overflow-hidden mb-4 bg-gray-100">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <h3 className="font-serif text-[#1a1a1a] text-lg text-center">{item.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}