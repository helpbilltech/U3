import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/layout/Layout';
import Hero from '../components/sections/Hero';
import FeaturedProducts from '../components/sections/FeaturedProducts';
import Benefits from '../components/sections/Benefits';
import AboutSection from '../components/sections/AboutSection';
import TestimonialsSlider from '../components/sections/TestimonialsSlider';
import ContactSection from '../components/sections/ContactSection';
import { products, testimonials } from '../utils/data';
const Home = () => {
  const [cart, setCart] = useState([]);
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const handleAddToCart = product => {
    setCart(prevCart => {
      const existingProduct = prevCart.find(item => item.id === product.id);
      if (existingProduct) {
        return prevCart.map(item => item.id === product.id ? {
          ...item,
          quantity: item.quantity + 1
        } : item);
      } else {
        return [...prevCart, {
          ...product,
          quantity: 1
        }];
      }
    });
  };
  return <Layout cartItemsCount={cart.reduce((total, item) => total + item.quantity, 0)}>
      <Hero />
      <AboutSection />
      <FeaturedProducts onAddToCart={handleAddToCart} />
      <Benefits />
      <TestimonialsSlider />
      <ContactSection />
    </Layout>;
};
export default Home;