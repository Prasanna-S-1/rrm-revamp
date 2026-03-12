import { motion } from 'framer-motion';

// A reusable sub-component for each individual stat block
const StatItem = ({ number, suffix, label, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative flex flex-col items-center justify-center p-8 group"
    >
      {/* The Number & Suffix */}
      <div className="flex items-baseline mb-3 relative z-10">
        <span className="text-6xl md:text-7xl font-serif text-white group-hover:scale-110 transition-transform duration-500 ease-out">
          {number}
        </span>
        <span className="text-3xl md:text-4xl font-serif text-[#c5a059] ml-1 group-hover:-translate-y-2 transition-transform duration-500 ease-out">
          {suffix}
        </span>
      </div>
      
      {/* Animated Gold Divider Line */}
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: "3rem" }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: delay + 0.3, ease: "easeInOut" }}
        className="h-[2px] bg-[#c5a059] mb-5 relative z-10"
      />
      
      {/* The Label */}
      <span className="text-gray-300 font-sans text-xs md:text-sm tracking-[0.2em] uppercase text-center relative z-10">
        {label}
      </span>

      {/* Subtle hover glow effect behind the text */}
      <div className="absolute inset-0 bg-[#c5a059] opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-lg blur-xl pointer-events-none"></div>
    </motion.div>
  );
};

export default function StatsCounter() {
  // We keep the exact text and numbers requested from the video
  const statsData = [
    { number: "0", suffix: "+", label: "Years of Experience" },
    { number: "7", suffix: "%", label: "Client Satisfaction" },
    { number: "0", suffix: "K+", label: "Projects Completed" },
    { number: "7", suffix: "%", label: "On-Time Delivery" }
  ];

  return (
    <section className="relative w-full py-24 md:py-32 overflow-hidden bg-[#1a1a1a]">
      
      {/* 1. LUXURY BACKGROUND TEXTURE */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1620021305456-5561b36bc175?q=80&w=2000&auto=format&fit=crop" 
          alt="Dark Marble Texture" 
          className="w-full h-full object-cover opacity-20 mix-blend-overlay grayscale"
        />
        {/* Deep gradient to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a] via-[#1a1a1a]/80 to-[#1a1a1a]"></div>
      </div>

      {/* 2. STATS GRID */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 lg:divide-x lg:divide-[#c5a059]/20">
          
          {statsData.map((stat, index) => (
            <StatItem 
              key={index}
              number={stat.number}
              suffix={stat.suffix}
              label={stat.label}
              delay={index * 0.15} // Staggers the animation so they pop up one after another
            />
          ))}

        </div>
      </div>

      {/* Top and Bottom Gold Borders for that premium framed look */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059]/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059]/30 to-transparent"></div>

    </section>
  );
}