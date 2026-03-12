import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Hero() {
  // Advanced Framer Motion hook for the Parallax Effect
  const { scrollY } = useScroll();
  
  // As the user scrolls down 1000px, move the background down 300px
  const backgroundY = useTransform(scrollY, [0, 1000], ['0%', '30%']);
  // Fade out the hero text as they scroll down
  const textOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const textY = useTransform(scrollY, [0, 400], ['0%', '20%']);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      
      {/* 1. PARALLAX BACKGROUND */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0 h-[120%] w-full -top-[10%]"
      >
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop" 
          alt="Premium Marble Slab" 
          className="w-full h-full object-cover"
        />
        {/* Luxury Gradient Overlay: Dark at top for the Navbar, fading to transparent, dark at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/80"></div>
      </motion.div>

      {/* 2. MAIN TYPOGRAPHY & BUTTON */}
      <motion.div 
        style={{ opacity: textOpacity, y: textY }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center mt-16"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-10 tracking-wide leading-tight drop-shadow-2xl"
        >
          Luxury in Every <br className="hidden md:block" /> Slab
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
        >
          <Link 
            to="/explore" 
            className="group relative inline-flex items-center justify-center overflow-hidden bg-white text-[#1a1a1a] font-sans text-sm font-bold tracking-[0.2em] uppercase px-12 py-5 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_40px_rgba(197,160,89,0.4)]"
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">
              EXPLORE
            </span>
            {/* Hover fill effect */}
            <div className="absolute inset-0 h-full w-full scale-x-0 bg-[#c5a059] transition-transform duration-500 ease-out group-hover:scale-x-100 origin-left"></div>
          </Link>
        </motion.div>
      </motion.div>

      {/* 3. SCROLL DOWN INDICATOR */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        style={{ opacity: textOpacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/60 font-sans text-[10px] tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="w-full h-1/2 bg-[#c5a059]"
          />
        </div>
      </motion.div>

    </section>
  );
}