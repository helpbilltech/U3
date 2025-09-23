import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBagIcon, MenuIcon, XIcon, SearchIcon } from 'lucide-react';
import Magnet from '../ui/Magnet';
interface HeaderProps {
  cartItemsCount: number;
}
const Header = ({
  cartItemsCount = 0
}: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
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
  // Function to handle smooth scrolling to sections
  const scrollToSection = sectionId => {
    setIsMenuOpen(false);
    // If we're not on the home page, navigate to home first
    if (location.pathname !== '/') {
      // We'll let the regular Link component handle the navigation
      return;
    }
    // If we're already on the home page, scroll to the section
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };
  return <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${isScrolled ? 'bg-white bg-opacity-95 backdrop-blur-sm shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Magnet padding={50} magnetStrength={40}>
            <Link to="/" className="flex items-center">
              <motion.div initial={{
              opacity: 0,
              scale: 0.8
            }} animate={{
              opacity: 1,
              scale: 1
            }} transition={{
              duration: 0.5
            }} className="relative w-12 h-12 mr-3">
                <img src="/image.png" alt="U3 Natural Product Logo" className="w-full h-full object-contain" />
              </motion.div>
              <span className={`text-xl font-light transition-colors duration-300 ${isScrolled ? 'text-[#3c4e3c]' : 'text-[#3c4e3c]'}`}>
                U3 <span className="font-medium">Natural</span>
              </span>
            </Link>
          </Magnet>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`hover:text-[#8a9e8a] font-medium transition-colors ${isScrolled ? 'text-[#3c4e3c]' : 'text-[#3c4e3c]'}`}>
              Home
            </Link>
            <Link to="/products" className={`hover:text-[#8a9e8a] font-medium transition-colors ${isScrolled ? 'text-[#3c4e3c]' : 'text-[#3c4e3c]'}`}>
              Products
            </Link>
            <Link to="/#about" onClick={e => {
            e.preventDefault();
            scrollToSection('about');
          }} className={`hover:text-[#8a9e8a] font-medium transition-colors ${isScrolled ? 'text-[#3c4e3c]' : 'text-[#3c4e3c]'}`}>
              About
            </Link>
            <Link to="/#contact" onClick={e => {
            e.preventDefault();
            scrollToSection('contact');
          }} className={`hover:text-[#8a9e8a] font-medium transition-colors ${isScrolled ? 'text-[#3c4e3c]' : 'text-[#3c4e3c]'}`}>
              Contact
            </Link>
          </nav>
          {/* Cart and Menu Icons */}
          <div className="flex items-center space-x-4">
            <motion.button whileHover={{
            scale: 1.1
          }} whileTap={{
            scale: 0.95
          }} className={`p-2 rounded-full transition-colors ${isScrolled ? 'hover:bg-gray-100 text-[#3c4e3c]' : 'hover:bg-white hover:bg-opacity-20 text-[#3c4e3c]'}`}>
              <SearchIcon size={20} />
            </motion.button>
            <Magnet padding={30} magnetStrength={35}>
              <Link to="/cart" className={`relative p-2 rounded-full transition-colors ${isScrolled ? 'hover:bg-gray-100 text-[#3c4e3c]' : 'hover:bg-white hover:bg-opacity-20 text-[#3c4e3c]'}`}>
                <ShoppingBagIcon size={20} />
                {cartItemsCount > 0 && <span className="absolute -top-1 -right-1 bg-[#8a9e8a] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {cartItemsCount}
                  </span>}
              </Link>
            </Magnet>
            <motion.button whileHover={{
            scale: 1.1
          }} whileTap={{
            scale: 0.95
          }} className={`md:hidden p-2 rounded-full transition-colors ${isScrolled ? 'hover:bg-gray-100 text-[#3c4e3c]' : 'hover:bg-white hover:bg-opacity-20 text-[#3c4e3c]'}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
            </motion.button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && <motion.div initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: 'auto'
      }} exit={{
        opacity: 0,
        height: 0
      }} transition={{
        duration: 0.3
      }} className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg overflow-hidden">
            <div className="container mx-auto px-4 py-6">
              <nav className="flex flex-col space-y-6">
                <Link to="/" className="text-[#3c4e3c] hover:text-[#8a9e8a] font-medium transition-colors py-2" onClick={() => setIsMenuOpen(false)}>
                  Home
                </Link>
                <Link to="/products" className="text-[#3c4e3c] hover:text-[#8a9e8a] font-medium transition-colors py-2" onClick={() => setIsMenuOpen(false)}>
                  Products
                </Link>
                <Link to="/#about" onClick={e => {
              e.preventDefault();
              scrollToSection('about');
            }} className="text-[#3c4e3c] hover:text-[#8a9e8a] font-medium transition-colors py-2">
                  About
                </Link>
                <Link to="/#contact" onClick={e => {
              e.preventDefault();
              scrollToSection('contact');
            }} className="text-[#3c4e3c] hover:text-[#8a9e8a] font-medium transition-colors py-2">
                  Contact
                </Link>
              </nav>
            </div>
          </motion.div>}
      </AnimatePresence>
    </header>;
};
export default Header;