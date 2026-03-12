import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// A custom component to make the stats fade in elegantly when scrolled into view
const StatItem = ({ number, suffix, label, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: delay }}
      className="flex flex-col items-center justify-center p-6"
    >
      <div className="flex items-baseline mb-2">
        <span className="text-5xl md:text-6xl font-serif text-[#1a1a1a]">{number}</span>
        <span className="text-2xl md:text-3xl font-serif text-[#c5a059] ml-1">{suffix}</span>
      </div>
      <div className="h-[1px] w-12 bg-[#c5a059] mb-4"></div>
      <span className="text-gray-500 font-sans text-xs tracking-widest uppercase text-center">
        {label}
      </span>
    </motion.div>
  );
};

export default function About() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  return (
    <div className="w-full bg-[#fcfcfc] pt-32 pb-24">
      
      {/* 1. PAGE HEADER */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-20 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-serif text-[#1a1a1a] mb-4"
        >
          About Us
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-2 text-sm font-sans text-gray-500"
        >
          <Link to="/" className="hover:text-[#c5a059] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#1a1a1a]">About Us</span>
        </motion.div>
      </section>

      {/* 2. MAIN STORY SECTION */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative h-[500px] md:h-[600px] w-full"
          >
            <img 
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1000&auto=format&fit=crop" 
              alt="Luxury Interior with Marble" 
              className="absolute inset-0 w-full h-full object-cover shadow-2xl"
            />
            {/* Decorative gold border frame to add depth */}
            <div className="absolute -inset-4 border border-[#c5a059]/30 -z-10 translate-x-4 translate-y-4"></div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={fadeUp}
            className="flex flex-col items-start"
          >
            <h4 className="text-[#c5a059] font-sans font-semibold tracking-widest uppercase text-xs mb-4">
              Where Stone Meets Mastery
            </h4>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] mb-8 leading-tight">
              RRM Marble- Redefining Perfection.
            </h2>
            <p className="text-gray-600 font-sans leading-relaxed mb-6">
              At RRM Marble, we transform natural stone into masterpieces. Combining elegance, strength, and innovation, we deliver solutions that stand the test of time.
            </p>
            <p className="text-gray-600 font-sans leading-relaxed mb-10">
              Every project reflects our commitment to quality, precision, and excellence—because perfection is not just our goal, it's our standard.
            </p>
            
            <Link 
              to="/contact" 
              className="bg-[#c5a059] text-white font-sans text-sm font-semibold tracking-widest uppercase px-10 py-4 hover:bg-[#1a1a1a] transition-colors duration-300"
            >
              Enquire Now
            </Link>
          </motion.div>

        </div>
      </section>

      {/* 3. STATS BANNER */}
      <section className="bg-[#f9f5ed] py-20 border-y border-[#c5a059]/20 mb-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-[#c5a059]/20">
            {/* Kept exactly as requested from the video text */}
            <StatItem number="0" suffix="+" label="Years of Experience" delay={0.1} />
            <StatItem number="7" suffix="%" label="Client Satisfaction" delay={0.2} />
            <StatItem number="0" suffix="K+" label="Projects Completed" delay={0.3} />
            <StatItem number="7" suffix="%" label="On-Time Delivery" delay={0.4} />
          </div>
        </div>
      </section>

      {/* 4. WHY RRM MARBLE STANDS OUT */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif text-[#1a1a1a]">
            Why RRM Marble Stands Out ?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* List Side */}
          <div className="flex flex-col gap-10">
            {[
              { 
                title: "Premium Quality Materials", 
                desc: "We source only the finest natural stone, ensuring durability, elegance, and lasting beauty in every project.",
                icon: "M4 6h16M4 12h16M4 18h16" // Equal lines icon
              },
              { 
                title: "Innovative Craftsmanship", 
                desc: "Our skilled artisans combine traditional techniques with modern technology to create flawless finishes.",
                icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" // Star icon
              },
              { 
                title: "Personalized Solutions", 
                desc: "We work closely with clients to bring their vision to life, tailoring each project to unique needs and styles.",
                icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" // User icon
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="flex items-start gap-6 group"
              >
                <div className="w-14 h-14 shrink-0 border border-[#c5a059] flex items-center justify-center text-[#c5a059] group-hover:bg-[#c5a059] group-hover:text-white transition-colors duration-500">
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-[#1a1a1a] mb-2">{feature.title}</h3>
                  <p className="text-gray-600 font-sans text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full h-[400px] md:h-[500px]"
          >
            <img 
              src="https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=1000&auto=format&fit=crop" 
              alt="Marble Dining Table" 
              className="w-full h-full object-cover shadow-xl"
            />
          </motion.div>

        </div>
      </section>

    </div>
  );
}