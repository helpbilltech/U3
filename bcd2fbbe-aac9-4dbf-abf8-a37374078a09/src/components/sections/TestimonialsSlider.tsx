import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '../../utils/data';
import { useScrollAnimation, fadeIn } from '../../utils/animations';
const TestimonialsSlider = () => {
  const [current, setCurrent] = useState(0);
  const [ref, inView] = useScrollAnimation(0.2);
  // Auto-advance the slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => prev === testimonials.length - 1 ? 0 : prev + 1);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  const slideVariants = {
    enter: direction => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] // Custom ease curve
      }
    },
    exit: direction => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }
    })
  };
  const handleNext = () => {
    setCurrent(prev => prev === testimonials.length - 1 ? 0 : prev + 1);
  };
  const handlePrev = () => {
    setCurrent(prev => prev === 0 ? testimonials.length - 1 : prev - 1);
  };
  const handleDotClick = index => {
    setCurrent(index);
  };
  const direction = index => {
    if (index === current) return 0;
    if (index > current && !(current === 0 && index === testimonials.length - 1) || current === testimonials.length - 1 && index === 0) {
      return 1;
    }
    return -1;
  };
  return <section className="py-20 bg-white" id="testimonials">
      <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeIn} className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light mb-4 text-[#3c4e3c]">
            What Our Clients Say
          </h2>
          <div className="w-24 h-1 bg-[#8a9e8a] mx-auto mb-6"></div>
        </div>
        <div className="relative max-w-3xl mx-auto px-4">
          <div className="overflow-hidden">
            <div className="h-80 md:h-64 flex items-center justify-center relative">
              <AnimatePresence initial={false} custom={direction(current)}>
                <motion.div key={current} custom={direction(current)} variants={slideVariants} initial="enter" animate="center" exit="exit" className="absolute w-full">
                  <div className="bg-[#f8f7f4] p-8 md:p-12 rounded-lg text-center">
                    <div className="flex justify-center mb-6">
                      {[...Array(testimonials[current].rating)].map((_, i) => <svg key={i} className="w-5 h-5 text-[#8a9e8a] mx-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>)}
                    </div>
                    <p className="text-[#5c6d5c] text-lg italic mb-6">
                      "{testimonials[current].text}"
                    </p>
                    <p className="font-medium text-[#3c4e3c]">
                      — {testimonials[current].name}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          {/* Navigation arrows */}
          <button onClick={handlePrev} className="cursor-target absolute top-1/2 left-0 -translate-y-1/2 -translate-x-6 md:-translate-x-12 bg-white w-10 h-10 rounded-full shadow-md flex items-center justify-center text-[#3c4e3c] hover:bg-[#f8f7f4] transition-colors" aria-label="Previous testimonial">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button onClick={handleNext} className="cursor-target absolute top-1/2 right-0 -translate-y-1/2 translate-x-6 md:translate-x-12 bg-white w-10 h-10 rounded-full shadow-md flex items-center justify-center text-[#3c4e3c] hover:bg-[#f8f7f4] transition-colors" aria-label="Next testimonial">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
          {/* Dots */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => <button key={index} onClick={() => handleDotClick(index)} className={`cursor-target w-2 h-2 rounded-full ${current === index ? 'bg-[#8a9e8a] w-4' : 'bg-gray-300'} transition-all`} aria-label={`Go to testimonial ${index + 1}`} />)}
          </div>
        </div>
      </motion.div>
    </section>;
};
export default TestimonialsSlider;