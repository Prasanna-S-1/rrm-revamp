import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Home() {
  // FAQ State
  const [activeFaq, setActiveFaq] = useState(null);

  // Animation variants for smooth scroll reveals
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

  return (
    <div className="w-full">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax feel */}
        <motion.div 
          className="absolute inset-0 z-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <img 
            src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop" 
            alt="Luxury Marble Background" 
            className="w-full h-full object-cover"
          />
          {/* Dark gradient overlay to make text pop */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8 tracking-wide leading-tight"
          >
            Luxury in Every <br className="hidden md:block" /> Slab
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <Link 
              to="/explore" 
              className="inline-block bg-white text-[#1a1a1a] font-sans text-sm font-semibold tracking-widest uppercase px-10 py-4 hover:bg-[#c5a059] hover:text-white transition-colors duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(197,160,89,0.4)]"
            >
              EXPLORE
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT US SNIPPET */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
              className="flex flex-col items-start"
            >
              <h4 className="text-[#c5a059] font-sans font-semibold tracking-widest uppercase text-sm mb-4">
                About Us
              </h4>
              <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] mb-8 leading-tight">
                Where Excellence Begins
              </h2>
              <p className="text-gray-600 font-sans leading-relaxed mb-8">
                At RRM Marble, we craft timeless stone with elegance, durability, and innovation—delivering quality and satisfaction in every project.
              </p>
              
              <div className="flex flex-col gap-6 mb-10 w-full">
                <div className="flex items-start gap-4">
                  <div className="mt-1 min-w-[24px] text-[#c5a059]">
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-[#1a1a1a] text-lg">Premium Materials:</h5>
                    <p className="text-gray-600 font-sans text-sm mt-1">Only the finest, ethically sourced natural stones.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 min-w-[24px] text-[#c5a059]">
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-[#1a1a1a] text-lg">Superior Craftsmanship:</h5>
                    <p className="text-gray-600 font-sans text-sm mt-1">Expert artisans shaping stone with precision and care.</p>
                  </div>
                </div>
              </div>

              <Link to="/about" className="inline-flex items-center gap-2 text-[#1a1a1a] font-sans font-semibold tracking-widest uppercase text-sm border-b-2 border-[#1a1a1a] pb-1 hover:text-[#c5a059] hover:border-[#c5a059] transition-all duration-300">
                Learn More
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}
              className="relative h-[600px] w-full"
            >
              <img src="https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=800&auto=format&fit=crop" alt="Marble Slabs" className="absolute inset-0 w-full h-full object-cover shadow-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. CORE PILLARS */}
      <section className="py-24 bg-[#fcfcfc]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-3xl md:text-4xl font-serif text-[#1a1a1a] mb-16"
          >
            The Core Pillars of RRM Marble
          </motion.h2>

          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
          >
            {[
              { title: "Timeless Quality", desc: "Stone crafted to last.", icon: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" },
              { title: "Trusted Service", desc: "Care from start to end.", icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
              { title: "Proven Excellence", desc: "Legacy built on trust.", icon: "M12 15l-3.09 1.63.59-3.45-2.5-2.44 3.46-.5L12 7l1.54 3.24 3.46.5-2.5 2.44.59 3.45L12 15z" }
            ].map((pillar, i) => (
              <motion.div 
                key={i} variants={fadeUp}
                className="bg-white p-10 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-[#f9f5ed] flex items-center justify-center text-[#c5a059] mb-6 group-hover:bg-[#c5a059] group-hover:text-white transition-colors duration-300">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d={pillar.icon} /></svg>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1a1a1a] mb-3">{pillar.title}</h3>
                <p className="text-gray-600 font-sans text-sm">{pillar.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action Banner inside Pillars section */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="relative w-full py-16 px-6 md:px-12 bg-[#1a1a1a] text-white overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 opacity-20">
              <img src="https://images.unsplash.com/photo-1620021305456-5561b36bc175?q=80&w=1200&auto=format&fit=crop" alt="Texture" className="w-full h-full object-cover mix-blend-overlay" />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto">
              <div className="text-left md:w-2/3">
                <h2 className="text-3xl font-serif mb-4">Premium Marble. Superior Service.</h2>
                <p className="text-gray-300 font-sans text-sm md:text-base leading-relaxed">
                  At RRM Marble, elegance meets durability. Every project reflects our passion for perfection.
                </p>
              </div>
              <Link to="/contact" className="shrink-0 bg-[#c5a059] text-white font-sans text-sm font-semibold tracking-widest uppercase px-8 py-4 hover:bg-white hover:text-[#1a1a1a] transition-colors duration-300">
                CONTACT US
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. FEATURED COLLECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-[90rem] mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-[#c5a059] mb-4">Our Featured Collection</h2>
            <p className="text-gray-600 font-sans text-sm uppercase tracking-widest">A glimpse of what we offer.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Dolomite", img: "https://images.unsplash.com/photo-1598331668826-20cecb598211?q=80&w=600&auto=format&fit=crop" },
              { name: "Onyx", img: "https://images.unsplash.com/photo-1615529143586-7b8ecdf11102?q=80&w=600&auto=format&fit=crop" },
              { name: "Marble", img: "https://images.unsplash.com/photo-1620021305456-5561b36bc175?q=80&w=600&auto=format&fit=crop" },
              { name: "Granite", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop" }
            ].map((stone, i) => (
              <motion.div 
                key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group relative h-[450px] overflow-hidden bg-gray-100 cursor-pointer"
              >
                <img src={stone.img} alt={stone.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-end pb-12">
                  <h3 className="text-white font-serif text-2xl mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{stone.name}</h3>
                  <Link to={`/explore`} className="bg-transparent border border-white text-white font-sans text-xs uppercase tracking-widest px-6 py-2 hover:bg-white hover:text-black transition-colors duration-300 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                    Explore
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQs SECTION */}
      <section className="py-24 bg-[#fcfcfc]">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-[#1a1a1a]">Got Questions? We've Got Answers</h2>
          </motion.div>

          <div className="space-y-4">
            {[
              { q: "Do you provide customized marble solutions?", a: "Yes! We offer custom cuts, finishes, and designs to perfectly suit your project requirements." },
              { q: "Do you deliver outside Tirunelveli?", a: "Yes, we provide delivery services across Tamil Nadu and can arrange shipments to other locations as well." },
              { q: "How long does delivery take?", a: "Delivery times depend on the specific material and order size. Standard orders are typically delivered within 3-5 business days." }
            ].map((faq, index) => (
              <motion.div 
                key={index} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="border border-gray-200 bg-white"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full text-left px-8 py-6 flex justify-between items-center focus:outline-none"
                >
                  <span className={`font-serif text-lg transition-colors duration-300 ${activeFaq === index ? 'text-[#c5a059]' : 'text-[#1a1a1a]'}`}>
                    {faq.q}
                  </span>
                  <span className="text-[#c5a059] text-2xl font-light">
                    {activeFaq === index ? '−' : '+'}
                  </span>
                </button>
                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-6 text-gray-600 font-sans text-sm leading-relaxed border-t border-gray-100 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}