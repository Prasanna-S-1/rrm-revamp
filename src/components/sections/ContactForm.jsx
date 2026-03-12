import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Simulated form submission for that premium interactive feel
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request delay (2 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset the form after 3 seconds of showing the success message
      setTimeout(() => {
        setIsSubmitted(false);
        e.target.reset(); // Clears all the input fields
      }, 3000);
    }, 2000);
  };

  return (
    <div className="bg-white p-10 md:p-14 shadow-2xl border border-gray-100 relative overflow-hidden">
      
      {/* Decorative Gold Accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent opacity-50"></div>

      <h2 className="text-3xl md:text-4xl font-serif text-[#1a1a1a] mb-8">Get in Touch</h2>
      
      <form className="flex flex-col gap-8 relative z-10" onSubmit={handleSubmit}>
        
        {/* Name Fields */}
        <div>
          <label className="block text-sm font-serif font-bold text-[#1a1a1a] mb-4">Name *</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="flex flex-col relative group">
              <input 
                type="text" 
                id="firstName"
                required
                className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-transparent transition-colors text-sm font-sans text-gray-700 peer"
              />
              {/* Animated Bottom Border */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#c5a059] transition-all duration-300 peer-focus:w-full"></div>
              <label htmlFor="firstName" className="text-xs text-gray-400 mt-2 font-sans transition-colors peer-focus:text-[#c5a059]">First</label>
            </div>
            
            <div className="flex flex-col relative group">
              <input 
                type="text" 
                id="lastName"
                required
                className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-transparent transition-colors text-sm font-sans text-gray-700 peer"
              />
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#c5a059] transition-all duration-300 peer-focus:w-full"></div>
              <label htmlFor="lastName" className="text-xs text-gray-400 mt-2 font-sans transition-colors peer-focus:text-[#c5a059]">Last</label>
            </div>
          </div>
        </div>

        {/* Email Field */}
        <div className="flex flex-col relative">
          <label htmlFor="email" className="block text-sm font-serif font-bold text-[#1a1a1a] mb-2">Email *</label>
          <input 
            type="email" 
            id="email"
            required
            className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-transparent transition-colors text-sm font-sans text-gray-700 peer"
          />
          <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#c5a059] transition-all duration-300 peer-focus:w-full"></div>
        </div>

        {/* Phone Field */}
        <div className="flex flex-col relative">
          <label htmlFor="phone" className="block text-sm font-serif font-bold text-[#1a1a1a] mb-2">Phone *</label>
          <input 
            type="tel" 
            id="phone"
            required
            className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-transparent transition-colors text-sm font-sans text-gray-700 peer"
          />
          <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#c5a059] transition-all duration-300 peer-focus:w-full"></div>
        </div>

        {/* Single Line Text */}
        <div className="flex flex-col relative">
          <label htmlFor="singleLineText" className="block text-sm font-serif font-bold text-[#1a1a1a] mb-2">Single Line Text</label>
          <input 
            type="text" 
            id="singleLineText"
            className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-transparent transition-colors text-sm font-sans text-gray-700 peer"
          />
          <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#c5a059] transition-all duration-300 peer-focus:w-full"></div>
        </div>

        {/* Interactive Submit Button */}
        <div className="mt-6 h-14 relative">
          <AnimatePresence mode="wait">
            {!isSubmitting && !isSubmitted && (
              <motion.button 
                key="submit"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                type="submit"
                className="absolute inset-0 bg-[#c5a059] text-white font-sans text-sm font-semibold tracking-widest uppercase hover:bg-[#1a1a1a] transition-colors duration-300 shadow-md"
              >
                Submit
              </motion.button>
            )}

            {isSubmitting && (
              <motion.button 
                key="submitting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                disabled
                className="absolute inset-0 bg-[#1a1a1a] text-white font-sans text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-3 cursor-not-allowed"
              >
                <svg className="animate-spin h-5 w-5 text-[#c5a059]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending...
              </motion.button>
            )}

            {isSubmitted && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-green-50 border border-green-200 text-green-700 font-sans text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2"
              >
                <svg fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                Message Sent
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </form>
    </div>
  );
}