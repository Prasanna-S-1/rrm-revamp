import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Contact() {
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
          Contact
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-2 text-sm font-sans text-gray-500"
        >
          <Link to="/" className="hover:text-[#c5a059] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#1a1a1a]">Contact</span>
        </motion.div>
      </section>

      {/* 2. MAIN CONTACT SECTION */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Left Side: The Form */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={fadeUp}
            className="bg-white p-10 md:p-14 shadow-2xl border border-gray-100"
          >
            <h2 className="text-3xl font-serif text-[#1a1a1a] mb-8">Get in Touch</h2>
            
            <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
              
              {/* Name Fields */}
              <div>
                <label className="block text-sm font-serif font-bold text-[#1a1a1a] mb-4">Name *</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col">
                    <input 
                      type="text" 
                      id="firstName"
                      className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#c5a059] transition-colors text-sm font-sans text-gray-700"
                    />
                    <label htmlFor="firstName" className="text-xs text-gray-400 mt-2 font-sans">First</label>
                  </div>
                  <div className="flex flex-col">
                    <input 
                      type="text" 
                      id="lastName"
                      className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#c5a059] transition-colors text-sm font-sans text-gray-700"
                    />
                    <label htmlFor="lastName" className="text-xs text-gray-400 mt-2 font-sans">Last</label>
                  </div>
                </div>
              </div>

              {/* Email Field */}
              <div className="flex flex-col">
                <label htmlFor="email" className="block text-sm font-serif font-bold text-[#1a1a1a] mb-2">Email *</label>
                <input 
                  type="email" 
                  id="email"
                  className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#c5a059] transition-colors text-sm font-sans text-gray-700"
                />
              </div>

              {/* Phone Field */}
              <div className="flex flex-col">
                <label htmlFor="phone" className="block text-sm font-serif font-bold text-[#1a1a1a] mb-2">Phone *</label>
                <input 
                  type="tel" 
                  id="phone"
                  className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#c5a059] transition-colors text-sm font-sans text-gray-700"
                />
              </div>

              {/* Single Line Text */}
              <div className="flex flex-col">
                <label htmlFor="singleLineText" className="block text-sm font-serif font-bold text-[#1a1a1a] mb-2">Single Line Text</label>
                <input 
                  type="text" 
                  id="singleLineText"
                  className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#c5a059] transition-colors text-sm font-sans text-gray-700"
                />
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                className="self-start mt-4 bg-[#c5a059] text-white font-sans text-sm font-semibold tracking-widest uppercase px-12 py-4 hover:bg-[#1a1a1a] transition-colors duration-300"
              >
                Submit
              </button>
            </form>
          </motion.div>

          {/* Right Side: Information & Map */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={fadeUp}
            className="flex flex-col gap-10"
          >
            {/* Address Cards */}
            <div className="bg-[#f9f5ed] p-10 border-l-4 border-[#c5a059]">
              <div className="mb-8">
                <h3 className="flex items-center gap-2 font-serif font-bold text-xl text-[#1a1a1a] mb-4">
                  <span className="text-[#c5a059]">•</span> Head Office:
                </h3>
                <p className="text-gray-600 font-sans text-sm leading-relaxed pl-5">
                  Leiron Building, 1st Floor, 3/196<br/>
                  4/197, Opposite to Ganga<br/>
                  Grandeur, Near Appta Market,<br/>
                  Thirupathisaram, Therakalputhoor,<br/>
                  Pin code - 629901, Kanyakumari<br/>
                  District, Tamilnadu, India.
                </p>
              </div>

              <div>
                <h3 className="flex items-center gap-2 font-serif font-bold text-xl text-[#1a1a1a] mb-4">
                  <span className="text-[#c5a059]">•</span> Site Address:
                </h3>
                <p className="text-gray-600 font-sans text-sm leading-relaxed pl-5">
                  sf no.389/1a2&3 389/1a4, NH-7<br/>
                  (tirunelveli highway) south<br/>
                  karungulam Village, Nanguneri,<br/>
                  Tirunelveli District, TamilNadu -<br/>
                  627108, India.
                </p>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="w-full h-[350px] bg-gray-200 shadow-xl overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15764.120353922332!2d77.43391295!3d8.17387395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04f128e085483d%3A0xc6fb6ab450e1cc2f!2sKanyakumari%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1709210000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="RRM Marble Locations"
                className="grayscale hover:grayscale-0 transition-all duration-700"
              ></iframe>
            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
}