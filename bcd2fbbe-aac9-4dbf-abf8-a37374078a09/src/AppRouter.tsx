import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
// Page transition wrapper component
const PageTransition = ({
  children
}) => {
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} exit={{
    opacity: 0,
    y: -20
  }} transition={{
    duration: 0.4,
    ease: 'easeInOut'
  }} className="w-full">
      {children}
    </motion.div>;
};
// Animated routes component
const AnimatedRoutes = () => {
  const location = useLocation();
  return <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition>
              <Home />
            </PageTransition>} />
        <Route path="/products" element={<PageTransition>
              <Products />
            </PageTransition>} />
        <Route path="/product/:id" element={<PageTransition>
              <ProductDetail />
            </PageTransition>} />
        <Route path="/cart" element={<PageTransition>
              <Cart />
            </PageTransition>} />
      </Routes>
    </AnimatePresence>;
};
export function AppRouter() {
  return <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>;
}