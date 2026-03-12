import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-[#f9f9f9] border-t border-gray-200 pt-20 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand & Description */}
          <div className="flex flex-col">
            <h3 className="font-serif text-2xl font-bold text-[#1a1a1a] mb-6">
              RRM Marble
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed font-sans mb-6 pr-4">
              Choose from a stunning array of colors and textures. Every stone in our collection is unique, just like your vision.
            </p>
            {/* Social Icons (Placeholder SVGs styled for premium look) */}
            <div className="flex gap-4">
              {['Facebook', 'Twitter', 'Pinterest', 'YouTube'].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  aria-label={social}
                  className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-[#c5a059] hover:text-[#c5a059] transition-all duration-300 hover:shadow-md"
                >
                  <span className="sr-only">{social}</span>
                  {/* Generic Icon - Replace with specific SVGs if needed */}
                  <div className="w-4 h-4 bg-current rounded-sm" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigate Links */}
          <div className="flex flex-col">
            <h4 className="font-sans font-semibold text-sm tracking-widest uppercase text-[#1a1a1a] mb-6">
              Navigate
            </h4>
            <ul className="flex flex-col gap-4">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Explore Our Stones', path: '/explore' },
                { name: 'Contact', path: '/contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-600 hover:text-[#c5a059] transition-all duration-300 inline-block hover:translate-x-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Informations */}
          <div className="flex flex-col">
            <h4 className="font-sans font-semibold text-sm tracking-widest uppercase text-[#1a1a1a] mb-6">
              Informations
            </h4>
            <ul className="flex flex-col gap-4">
              {['Terms & Conditions', 'Return Policy', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <Link
                    to="#"
                    className="text-sm text-gray-600 hover:text-[#c5a059] transition-all duration-300 inline-block hover:translate-x-1"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Locations */}
          <div className="flex flex-col">
            <h4 className="font-sans font-semibold text-sm tracking-widest uppercase text-[#1a1a1a] mb-6">
              Locations:
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed font-sans">
              Head Office: Leiron Building, 1st Floor, 3/196 4/197, Opposite to Ganga Grandeur, Near Appta Market, Thirupathisaram, Therakalputhoor, Pin code - 629901, Kanyakumari District, Tamilnadu, India.
            </p>
          </div>

        </div>

        {/* Bottom Bar: Copyright */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-center items-center text-center">
          <p className="text-xs text-gray-500 font-sans tracking-wide">
            © 2021 RRM Marble. Developed By RRM Marble.
          </p>
        </div>
      </div>
    </footer>
  );
}