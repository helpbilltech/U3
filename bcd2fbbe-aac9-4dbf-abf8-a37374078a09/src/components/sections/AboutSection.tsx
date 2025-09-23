import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation, fadeIn, fadeInLeft, fadeInRight } from '../../utils/animations';
const AboutSection = () => {
  const [ref, inView] = useScrollAnimation(0.2);
  return <section className="py-20 bg-[#f8f7f4]" id="about">
      <div className="container mx-auto px-4">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeIn} className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light mb-4 text-[#3c4e3c]">
            Our Story
          </h2>
          <div className="w-24 h-1 bg-[#8a9e8a] mx-auto mb-6"></div>
          <p className="text-[#5c6d5c] text-lg leading-relaxed">
            Founded with a passion for natural beauty and wellness, U3 Natural
            Product creates premium skincare solutions using only the finest
            natural ingredients.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeInLeft} className="relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#e8e3d7] rounded-full -z-10"></div>
            <img src="/photo_2025-09-20_21-43-01.jpg" alt="Natural ingredients" className="rounded-lg shadow-xl w-full h-auto object-cover" />
          </motion.div>
          <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeInRight} className="space-y-6">
            <h3 className="text-2xl font-medium text-[#3c4e3c]">
              Nature's Finest Ingredients
            </h3>
            <p className="text-[#5c6d5c] leading-relaxed">
              Every U3 Natural product is thoughtfully crafted with ingredients
              sourced from nature's purest offerings. We believe in the power of
              natural elements to nourish, rejuvenate, and enhance your skin's
              natural beauty.
            </p>
            <p className="text-[#5c6d5c] leading-relaxed">
              Our commitment to quality means we never compromise with harmful
              chemicals, artificial fragrances, or synthetic additives. Just
              pure, effective skincare that works in harmony with your body.
            </p>
            <div className="pt-4">
              <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} className="cursor-target px-8 py-3 bg-[#8a9e8a] text-white rounded-md hover:bg-[#6a8a6a] transition-colors">
                Learn More About Our Process
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default AboutSection;