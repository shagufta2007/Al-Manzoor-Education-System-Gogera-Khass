import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Facebook, Youtube, Instagram } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Academics', path: '/academics' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Facilities', path: '/facilities' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'News & Events', path: '/news' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header className="fixed w-full z-50 transition-all duration-300">
      {/* Top Bar */}
      <div className={cn(
        "bg-emerald-900 text-white py-2 px-4 transition-all duration-300 overflow-hidden",
        isScrolled ? "h-0 py-0" : "h-auto"
      )}>
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs sm:text-sm">
          <div className="flex items-center space-x-4">
            <a href="tel:+923017360657" className="flex items-center hover:text-emerald-300 transition-colors">
              <Phone className="w-3 h-3 mr-1" /> +92 301 7360657
            </a>
            <a href="mailto:info@almanzoor.edu.pk" className="hidden sm:flex items-center hover:text-emerald-300 transition-colors">
              <Mail className="w-3 h-3 mr-1" /> info@almanzoor.edu.pk
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <a href="https://web.facebook.com/profile.php?id=61578880702531" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://www.youtube.com/@AlManzoorEducationSystem" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={cn(
        "transition-all duration-300 px-4 py-4",
        isScrolled ? "bg-white shadow-lg py-2" : "bg-white/90 backdrop-blur-sm"
      )}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-emerald-700 rounded-full flex items-center justify-center text-white font-bold text-xl">
             <img src="/bgwhite.png" alt="" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-emerald-900 text-lg leading-tight uppercase tracking-tighter">Al-Manzoor</span>
              <span className="text-[10px] text-emerald-700 font-semibold tracking-[0.2em] uppercase">Education System</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-emerald-600",
                  location.pathname === link.path ? "text-emerald-700 font-bold" : "text-gray-700"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/admissions"
              className="bg-emerald-700 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-emerald-800 transition-all transform hover:scale-105 shadow-md"
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-emerald-900"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 py-6 px-4"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "text-lg font-medium py-2 border-b border-gray-50",
                    location.pathname === link.path ? "text-emerald-700 font-bold" : "text-gray-700"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/admissions"
                className="bg-emerald-700 text-white px-6 py-3 rounded-xl text-center font-bold hover:bg-emerald-800 transition-all"
              >
                Apply Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
