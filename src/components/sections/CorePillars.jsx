import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function CorePillars() {
  // Animation variants for smooth, staggered reveals
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const pillarsData = [
    { 
      title: "Timeless Quality", 
      desc: "Stone crafted to last.", 
      // Diamond/Layer icon
      icon: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" 
    },
    { 
      title: "Trusted Service", 
      desc: "Care from start to end.", 
      // Shield/Heart icon
      icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" 
    },
    { 
      title: "Proven Excellence", 
      desc: "Legacy built on trust.", 
      // Star/Award icon
      icon: "M12 15l-3.09 1.63.59-3.45-2.5-2.44 3.46-.5L12 7l1.54 3.24 3.46.5-2.5 2.44.59 3.45L12 15z" 
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-[#fcfcfc]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        
        {/* 1. SECTION HEADER */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={fadeUp}
        >
          <h2 className="text-3xl md:text-5xl font-serif text-[#1a1a1a] mb-16 md:mb-20 tracking-wide">
            The Core Pillars of RRM Marble
          </h2>
        </motion.div>

        {/* 2. PILLARS GRID */}
        <motion.div 
          variants={staggerContainer} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 md:mb-32"
        >
          {pillarsData.map((pillar, i) => (
            <motion.div 
              key={i} 
              variants={fadeUp}
              className="bg-white p-12 border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 flex flex-col items-center text-center group"
            >
              {/* Animated Icon Ring */}
              <div className="w-20 h-20 rounded-full bg-[#f9f5ed] flex items-center justify-center text-[#c5a059] mb-8 group-hover:bg-[#c5a059] group-hover:text-white transition-colors duration-500 relative overflow-hidden">
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-500 mix-blend-overlay"></div>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10 relative z-10 transition-transform duration-500 group-hover:scale-110">
                  <path strokeLinecap="round" strokeLinejoin="round" d={pillar.icon} />
                </svg>
              </div>
              
              <h3 className="font-serif text-2xl font-bold text-[#1a1a1a] mb-4">
                {pillar.title}
              </h3>
              <p className="text-gray-500 font-sans text-sm leading-relaxed">
                {pillar.desc}
              </p>
              
              {/* Subtle accent line that grows on hover */}
              <div className="w-8 h-[2px] bg-gray-200 mt-8 group-hover:w-16 group-hover:bg-[#c5a059] transition-all duration-500"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* 3. CALL TO ACTION BANNER */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeUp}
          className="relative w-full py-20 px-8 md:px-16 bg-[#1a1a1a] text-white overflow-hidden shadow-2xl rounded-sm"
        >
          {/* Subtle marble texture background */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <img 
              src="https://images.unsplash.com/photo-1620021305456-5561b36bc175?q=80&w=1200&auto=format&fit=crop" 
              alt="Dark Texture" 
              className="w-full h-full object-cover mix-blend-overlay grayscale" 
            />
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10 max-w-5xl mx-auto">
            <div className="text-left md:w-2/3">
              <h2 className="text-3xl md:text-4xl font-serif mb-6 leading-tight">
                Premium Marble. <br className="hidden md:block" /> Superior Service.
              </h2>
              <p className="text-gray-400 font-sans text-sm md:text-base leading-relaxed pr-0 md:pr-10">
                At RRM Marble, elegance meets durability. Every project reflects our passion for perfection.
              </p>
            </div>
            
            <Link 
              to="/contact" 
              className="shrink-0 group relative inline-flex items-center justify-center overflow-hidden bg-[#c5a059] text-white font-sans text-sm font-bold tracking-[0.2em] uppercase px-10 py-5 transition-all duration-300 shadow-[0_0_20px_rgba(197,160,89,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              <span className="relative z-10 group-hover:text-[#1a1a1a] transition-colors duration-300">
                CONTACT US
              </span>
              <div className="absolute inset-0 h-full w-full scale-x-0 bg-white transition-transform duration-500 ease-out group-hover:scale-x-100 origin-left"></div>
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}