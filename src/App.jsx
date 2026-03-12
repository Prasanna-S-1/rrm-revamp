import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Layout Components (We will build these next)
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Explore from './pages/Explore';
import StoneDetail from './pages/StoneDetail';
import Contact from './pages/Contact';

// Premium Touch: Automatically scroll to the top of the page on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    /* flex-col and min-h-screen ensure that even if a page has very little content,
      the footer is always pushed securely to the very bottom of the screen.
    */
    <div className="flex flex-col min-h-screen bg-[#fcfcfc] text-[#1a1a1a] selection:bg-[#c5a059] selection:text-white font-sans">
      <ScrollToTop />
      
      {/* The Navbar will sit at the top of every single page */}
      <Navbar />

      {/* The main content area that switches out depending on the URL */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/explore" element={<Explore />} />
          {/* Dynamic route for individual stones (e.g., /explore/onyx) */}
          <Route path="/explore/:slug" element={<StoneDetail />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* The Footer will sit at the bottom of every single page */}
      <Footer />
    </div>
  );
}

export default App;