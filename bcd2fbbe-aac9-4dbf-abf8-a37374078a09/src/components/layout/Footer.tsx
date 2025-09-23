import React from 'react';
import { Link } from 'react-router-dom';
import { InstagramIcon, FacebookIcon, TwitterIcon } from 'lucide-react';
import { motion } from 'framer-motion';
const Footer = () => {
  return <footer className="bg-[#3c4e3c] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo and About */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center mb-6">
              <img src="/image.png" alt="U3 Natural Product Logo" className="w-10 h-10 mr-3" />
              <span className="text-xl font-light">
                U3 <span className="font-medium">Natural</span>
              </span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">
              Premium natural skincare products made with 100% natural
              ingredients. Designed to enhance your natural beauty.
            </p>
            <div className="flex space-x-4 mt-6">
              <motion.a href="#" whileHover={{
              y: -3
            }} className="cursor-target text-white hover:text-[#e8e3d7] transition-colors">
                <InstagramIcon size={20} />
              </motion.a>
              <motion.a href="#" whileHover={{
              y: -3
            }} className="cursor-target text-white hover:text-[#e8e3d7] transition-colors">
                <FacebookIcon size={20} />
              </motion.a>
              <motion.a href="#" whileHover={{
              y: -3
            }} className="cursor-target text-white hover:text-[#e8e3d7] transition-colors">
                <TwitterIcon size={20} />
              </motion.a>
            </div>
          </div>
          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-light mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="cursor-target text-gray-300 hover:text-white transition-colors inline-block">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="cursor-target text-gray-300 hover:text-white transition-colors inline-block">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/about" className="cursor-target text-gray-300 hover:text-white transition-colors inline-block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="cursor-target text-gray-300 hover:text-white transition-colors inline-block">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          {/* Categories */}
          <div className="col-span-1">
            <h3 className="text-lg font-light mb-6">Categories</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/products?category=cleanser" className="cursor-target text-gray-300 hover:text-white transition-colors inline-block">
                  Cleansers
                </Link>
              </li>
              <li>
                <Link to="/products?category=cream" className="cursor-target text-gray-300 hover:text-white transition-colors inline-block">
                  Creams
                </Link>
              </li>
              <li>
                <Link to="/products?category=treatment" className="cursor-target text-gray-300 hover:text-white transition-colors inline-block">
                  Treatments
                </Link>
              </li>
              <li>
                <Link to="/products?category=toner" className="cursor-target text-gray-300 hover:text-white transition-colors inline-block">
                  Toners
                </Link>
              </li>
            </ul>
          </div>
          {/* Newsletter */}
          <div className="col-span-1">
            <h3 className="text-lg font-light mb-6">Stay Updated</h3>
            <p className="text-gray-300 text-sm mb-4">
              Subscribe to our newsletter for exclusive offers and skincare
              tips.
            </p>
            <form className="space-y-3">
              <input type="email" placeholder="Your email address" className="w-full px-4 py-2 bg-[#4c5e4c] text-white placeholder-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e8e3d7]" />
              <motion.button whileHover={{
              scale: 1.03
            }} whileTap={{
              scale: 0.97
            }} type="submit" className="cursor-target w-full px-4 py-2 bg-[#e8e3d7] text-[#3c4e3c] font-medium rounded-md hover:bg-white transition-colors">
                Subscribe
              </motion.button>
            </form>
          </div>
        </div>
        <div className="border-t border-[#4c5e4c] mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-center md:text-left text-gray-400 text-sm">
              © {new Date().getFullYear()} U3 Natural Products. All rights
              reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-white text-sm">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-white text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;