import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faqsData } from '../../data/faqsData'; // Importing our clean data file

export default function FaqAccordion() {
  // State to track which FAQ is currently open. null means all are closed.
  const [activeFaq, setActiveFaq] = useState(null);

  // Animation variants for the section fading in as you scroll
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const toggleFaq = (index) => {
    // If clicking the one that's already open, close it. Otherwise, open the new one.
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <section className="py-24 md:py-32 bg-[#fcfcfc] border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        
        {/* 1. SECTION HEADER */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={fadeUp} 
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-[#1a1a1a] mb-4">
            Got Questions? We've Got Answers
          </h2>
          <div className="w-24 h-[2px] bg-[#c5a059] mx-auto mt-8"></div>
        </motion.div>

        {/* 2. THE ACCORDION LIST */}
        <div className="space-y-4">
          {faqsData.map((faq, index) => {
            const isOpen = activeFaq === index;

            return (
              <motion.div 
                key={index} 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true }} 
                variants={fadeUp}
                className={`bg-white border transition-colors duration-500 ${
                  isOpen ? 'border-[#c5a059] shadow-lg' : 'border-gray-200 hover:border-gray-300 shadow-sm'
                }`}
              >
                {/* Question Button */}
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-8 py-6 flex justify-between items-center focus:outline-none group"
                >
                  <span className={`font-serif text-lg md:text-xl transition-colors duration-300 pr-8 ${
                    isOpen ? 'text-[#c5a059]' : 'text-[#1a1a1a] group-hover:text-[#c5a059]'
                  }`}>
                    {faq.question}
                  </span>
                  
                  {/* Animated Plus/Minus Icon */}
                  <motion.div 
                    initial={false}
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-colors duration-300 ${
                      isOpen ? 'border-[#c5a059] bg-[#c5a059] text-white' : 'border-gray-300 text-gray-400 group-hover:border-[#c5a059] group-hover:text-[#c5a059]'
                    }`}
                  >
                    <span className="text-xl font-light leading-none mb-1">
                      {isOpen ? '−' : '+'}
                    </span>
                  </motion.div>
                </button>

                {/* Answer Reveal Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }} 
                      animate={{ height: 'auto', opacity: 1 }} 
                      exit={{ height: 0, opacity: 0 }} 
                      transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-8 pt-2">
                        <div className="w-full h-[1px] bg-gray-100 mb-6"></div>
                        <p className="text-gray-600 font-sans text-sm md:text-base leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}