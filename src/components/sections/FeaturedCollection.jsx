import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function FeaturedCollection() {
  // Animation variants for smooth, staggered reveals
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  // High-res placeholder images for the luxury stones
  const collections = [
    { name: "Dolomite", img: "https://images.unsplash.com/photo-1598331668826-20cecb598211?q=80&w=800&auto=format&fit=crop" },
    { name: "Onyx", img: "https://images.unsplash.com/photo-1615529143586-7b8ecdf11102?q=80&w=800&auto=format&fit=crop" },
    { name: "Marble", img: "https://images.unsplash.com/photo-1620021305456-5561b36bc175?q=80&w=800&auto=format&fit=crop" },
    { name: "Granite", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop" }
  ];

  return (
    <section className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-6 md:px-12">
        
        {/* 1. SECTION HEADER */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={fadeUp} 
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-[#c5a059] mb-4 tracking-wide">
            Our Featured Collection
          </h2>
          <p className="text-gray-500 font-sans text-xs md:text-sm uppercase tracking-[0.3em]">
            A glimpse of what we offer.
          </p>
        </motion.div>

        {/* 2. THE HOVER GALLERY GRID */}
        <motion.div 
          variants={staggerContainer} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {collections.map((stone, i) => (
            <motion.div 
              key={i} 
              variants={fadeUp}
              className="group relative h-[400px] md:h-[550px] overflow-hidden bg-[#f9f9f9] cursor-pointer shadow-sm hover:shadow-2xl transition-shadow duration-500"
            >
              {/* The Marble Image */}
              <img 
                src={stone.img} 
                alt={`${stone.name} Slab`} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110" 
              />
              
              {/* The Dark Gradient Overlay (Invisible until hovered) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-end pb-12">
                
                {/* The Stone Name */}
                <h3 className="text-white font-serif text-3xl mb-6 translate-y-8 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                  {stone.name}
                </h3>
                
                {/* The Explore Button */}
                <Link 
                  to="/explore" 
                  className="bg-transparent border border-white/50 text-white font-sans text-xs uppercase tracking-widest px-8 py-3 hover:bg-white hover:text-[#1a1a1a] transition-colors duration-300 translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 ease-out"
                >
                  Explore
                </Link>

              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}