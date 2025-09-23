import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation, fadeIn, staggerContainer } from '../../utils/animations';
const ContactSection = () => {
  const [ref, inView] = useScrollAnimation(0.2);
  return <section className="py-20 bg-[#f8f7f4]" id="contact">
      <div className="container mx-auto px-4">
        <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeIn} className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-light mb-4 text-[#3c4e3c]">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-[#8a9e8a] mx-auto mb-6"></div>
          <p className="text-[#5c6d5c] text-lg leading-relaxed">
            Have questions about our products? We'd love to hear from you.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={staggerContainer} className="bg-white p-8 rounded-lg shadow-sm">
            <motion.form variants={staggerContainer} className="space-y-6">
              <motion.div variants={fadeIn}>
                <label htmlFor="name" className="block text-sm font-medium text-[#3c4e3c] mb-1">
                  Your Name
                </label>
                <input type="text" id="name" className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8a9e8a] focus:border-transparent" placeholder="Jane Doe" />
              </motion.div>
              <motion.div variants={fadeIn}>
                <label htmlFor="email" className="block text-sm font-medium text-[#3c4e3c] mb-1">
                  Email Address
                </label>
                <input type="email" id="email" className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8a9e8a] focus:border-transparent" placeholder="jane@example.com" />
              </motion.div>
              <motion.div variants={fadeIn}>
                <label htmlFor="message" className="block text-sm font-medium text-[#3c4e3c] mb-1">
                  Message
                </label>
                <textarea id="message" rows={4} className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8a9e8a] focus:border-transparent" placeholder="Your message here..."></textarea>
              </motion.div>
              <motion.div variants={fadeIn}>
                <motion.button whileHover={{
                scale: 1.03
              }} whileTap={{
                scale: 0.97
              }} className="cursor-target w-full px-6 py-3 bg-[#8a9e8a] text-white rounded-md hover:bg-[#6a8a6a] transition-colors" type="submit">
                  Send Message
                </motion.button>
              </motion.div>
            </motion.form>
          </motion.div>
          <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeIn} className="flex flex-col justify-center">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-medium text-[#3c4e3c] mb-2">
                  Visit Our Store
                </h3>
                <p className="text-[#5c6d5c]">123 Beauty Street</p>
                <p className="text-[#5c6d5c]">Natural City, NC 12345</p>
              </div>
              <div>
                <h3 className="text-xl font-medium text-[#3c4e3c] mb-2">
                  Contact Information
                </h3>
                <p className="text-[#5c6d5c]">Email: info@u3natural.com</p>
                <p className="text-[#5c6d5c]">Phone: +123 456 7890</p>
              </div>
              <div>
                <h3 className="text-xl font-medium text-[#3c4e3c] mb-2">
                  Business Hours
                </h3>
                <p className="text-[#5c6d5c]">Monday - Friday: 9am - 6pm</p>
                <p className="text-[#5c6d5c]">Saturday: 10am - 4pm</p>
                <p className="text-[#5c6d5c]">Sunday: Closed</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default ContactSection;