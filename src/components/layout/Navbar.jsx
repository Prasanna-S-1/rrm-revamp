import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Explore Our Stones', path: '/explore' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Handle the scroll effect for the premium transparent-to-solid transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 group">
            {/* Placeholder for the Golden RRM Logo */}
            <div className="w-12 h-12 flex items-center justify-center border-2 border-[#c5a059] text-[#c5a059] font-serif font-bold text-xl tracking-wider group-hover:bg-[#c5a059] group-hover:text-white transition-colors duration-300">
              RRM
            </div>
            <div className="flex flex-col">
              <span className={`font-serif text-lg tracking-widest leading-tight ${isScrolled ? 'text-[#1a1a1a]' : 'text-[#1a1a1a] lg:text-white'} transition-colors duration-300`}>
                RRM MARBLE
              </span>
              <span className={`text-[10px] tracking-[0.2em] uppercase ${isScrolled ? 'text-gray-500' : 'text-gray-600 lg:text-gray-300'} transition-colors duration-300`}>
                And Granites
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative font-sans text-sm font-medium tracking-wide transition-colors duration-300 ${
                    isActive
                      ? 'text-[#c5a059]'
                      : isScrolled
                      ? 'text-gray-800 hover:text-[#c5a059]'
                      : 'text-gray-800 lg:text-white lg:hover:text-[#c5a059]'
                  }`}
                >
                  {link.name}
                  {/* Animated Gold Underline for active state */}
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#c5a059]"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}

            {/* Search Icon */}
            <button aria-label="Search" className={`ml-4 transition-colors duration-300 ${isScrolled ? 'text-gray-800 hover:text-[#c5a059]' : 'text-gray-800 lg:text-white lg:hover:text-[#c5a059]'}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden p-2 focus:outline-none ${isScrolled ? 'text-gray-800' : 'text-gray-800'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="w-6 flex flex-col gap-1.5 items-end">
              <span className={`block h-[2px] bg-current transition-all duration-300 ${isMobileMenuOpen ? 'w-6 rotate-45 translate-y-[8px]' : 'w-6'}`} />
              <span className={`block h-[2px] bg-current transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'w-4'}`} />
              <span className={`block h-[2px] bg-current transition-all duration-300 ${isMobileMenuOpen ? 'w-6 -rotate-45 -translate-y-[8px]' : 'w-5'}`} />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white pt-28 px-6 pb-6 flex flex-col gap-6 lg:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-2xl font-serif text-[#1a1a1a] border-b border-gray-100 pb-4"
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-auto">
              <p className="text-sm text-gray-500 font-sans">Contact us for inquiries</p>
              <p className="text-lg font-serif text-[#c5a059] mt-2">+91 123 456 7890</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}