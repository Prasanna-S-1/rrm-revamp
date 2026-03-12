import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function StoneCard({ stone, index }) {
  // Staggered entrance animation based on the card's index in the grid
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.6, 
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: index * 0.1 // Creates the cascading waterfall effect
      } 
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      layout // Allows Framer Motion to smoothly animate the card when grid filters change
      className="group flex flex-col bg-white border border-gray-100 hover:border-transparent hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500"
    >
      {/* 1. IMAGE WRAPPER (Interactive Hover Zone) */}
      <div className="relative aspect-square overflow-hidden bg-[#f9f9f9]">
        {/* The Marble Image */}
        <img 
          src={stone.image} 
          alt={stone.name} 
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
        />
        
        {/* The Overlay & Read More Button */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
          <Link 
            to={`/explore/${stone.slug}`}
            className="bg-white text-[#1a1a1a] font-sans text-xs font-bold tracking-widest uppercase px-8 py-3 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 hover:bg-[#c5a059] hover:text-white shadow-xl"
          >
            Read more
          </Link>
        </div>

        {/* Optional: Premium Corner Accent */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#c5a059] opacity-0 group-hover:opacity-100 transition-opacity duration-500 m-4"></div>
      </div>

      {/* 2. TEXT DETAILS */}
      <div className="p-6 text-center flex flex-col items-center justify-center relative bg-white">
        {/* Category Label */}
        <span className="text-gray-400 font-sans text-[10px] tracking-[0.2em] uppercase mb-2">
          {stone.category}
        </span>
        
        {/* Stone Name */}
        <Link to={`/explore/${stone.slug}`}>
          <h3 className="font-serif text-xl md:text-2xl text-[#1a1a1a] group-hover:text-[#c5a059] transition-colors duration-300">
            {stone.name}
          </h3>
        </Link>
      </div>
    </motion.div>
  );
}