import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from 'lucide-react';
import Button from '../ui/Button';
import Magnet from '../ui/Magnet';
const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0
  });
  const heroRef = useRef(null);
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    const handleMouseMove = e => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePosition({
        x,
        y
      });
    };
    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);
  return <section ref={heroRef} className="relative min-h-screen flex items-center bg-[#f8f7f4] overflow-hidden">
      {/* Background elements with parallax and cursor following */}
      <motion.div className="absolute top-1/4 -left-12 w-64 h-64 rounded-full bg-[#e8e3d7] opacity-50" style={{
      y: scrollY * -0.2,
      x: mousePosition.x * 0.02,
      y: scrollY * -0.2 + mousePosition.y * 0.02
    }} animate={{
      scale: [1, 1.05, 1],
      transition: {
        duration: 5,
        repeat: Infinity,
        repeatType: 'reverse'
      }
    }} />
      <motion.div className="absolute bottom-1/4 -right-12 w-96 h-96 rounded-full bg-[#e8e3d7] opacity-40" style={{
      y: scrollY * 0.1,
      x: -mousePosition.x * 0.01,
      y: scrollY * 0.1 - mousePosition.y * 0.01
    }} animate={{
      scale: [1, 1.03, 1],
      transition: {
        duration: 7,
        repeat: Infinity,
        repeatType: 'reverse'
      }
    }} />
      <div className="container mx-auto px-4 py-16 md:py-0 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          ease: 'easeOut'
        }} className="text-center md:text-left">
            <motion.div initial={{
            opacity: 0,
            scale: 0.9
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            delay: 0.2,
            duration: 0.5
          }} className="mb-6 inline-block">
              <div className="w-20 h-1 bg-[#8a9e8a] mb-6 md:mx-0 mx-auto"></div>
              <h3 className="text-[#8a9e8a] uppercase tracking-widest font-medium">
                Premium Skincare
              </h3>
            </motion.div>
            <motion.h1 initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.4,
            duration: 0.6
          }} className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 text-[#3c4e3c]">
              Natural Beauty
              <br />
              <span className="font-medium">For Your Skin</span>
            </motion.h1>
            <motion.p initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} transition={{
            delay: 0.6,
            duration: 0.6
          }} className="text-[#5c6d5c] text-lg mb-10 max-w-lg mx-auto md:mx-0">
              Discover our collection of 100% natural skincare products designed
              to nourish, protect, and enhance your natural beauty.
            </motion.p>
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.8,
            duration: 0.6
          }} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
              <Magnet padding={50} magnetStrength={30}>
                <Button variant="primary" size="lg" className="flex items-center justify-center bg-[#8a9e8a] hover:bg-[#6a8a6a]" isTargetCursor={false}>
                  Shop Now <ArrowRightIcon size={18} className="ml-2" />
                </Button>
              </Magnet>
              <Magnet padding={50} magnetStrength={30}>
                <Button variant="outline" size="lg" className="border-[#8a9e8a] text-[#3c4e3c]" isTargetCursor={false}>
                  Learn More
                </Button>
              </Magnet>
            </motion.div>
          </motion.div>
          <motion.div initial={{
          opacity: 0,
          x: 30
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.5,
          ease: 'easeOut'
        }} className="relative flex justify-center items-center">
            {/* Logo animation that follows cursor */}
            <motion.div initial={{
            opacity: 0,
            scale: 0.5,
            rotate: -10
          }} animate={{
            opacity: 1,
            scale: 1,
            rotate: 0
          }} transition={{
            duration: 1.2,
            delay: 0.3,
            ease: [0.23, 1.64, 0.32, 0.99]
          }} style={{
            x: mousePosition.x * 0.03,
            y: mousePosition.y * 0.03
          }} className="relative w-full max-w-md flex justify-center">
              {/* Glowing effect behind the logo that follows cursor more intensely */}
              <motion.div className="absolute inset-0 rounded-full bg-white blur-xl opacity-70 scale-110" style={{
              x: mousePosition.x * 0.05,
              y: mousePosition.y * 0.05
            }}></motion.div>
              {/* Animated circles around the logo */}
              <motion.div className="absolute inset-0 border-2 border-[#8a9e8a] rounded-full opacity-30" animate={{
              rotate: 360
            }} transition={{
              duration: 25,
              ease: 'linear',
              repeat: Infinity
            }} style={{
              x: mousePosition.x * -0.02,
              y: mousePosition.y * -0.02
            }}></motion.div>
              <motion.div className="absolute inset-0 scale-90 border border-[#8a9e8a] rounded-full opacity-20" animate={{
              rotate: -360
            }} transition={{
              duration: 30,
              ease: 'linear',
              repeat: Infinity
            }} style={{
              x: mousePosition.x * 0.01,
              y: mousePosition.y * 0.01
            }}></motion.div>
              {/* Main logo with subtle hover animation */}
              <motion.div whileHover={{
              scale: 1.05
            }} transition={{
              type: 'spring',
              stiffness: 300
            }} className="relative z-10 w-64 h-64 md:w-80 md:h-80">
                <img src="/image.png" alt="U3 Natural Logo" className="w-full h-full object-contain drop-shadow-xl" />
              </motion.div>
              {/* Cursor-following particles */}
              {[...Array(8)].map((_, i) => <motion.div key={i} className="absolute w-2 h-2 rounded-full bg-[#8a9e8a] opacity-60" initial={{
              x: Math.random() * 200 - 100,
              y: Math.random() * 200 - 100,
              scale: Math.random() * 0.5 + 0.5
            }} animate={{
              x: Math.random() * 200 - 100 + mousePosition.x * 0.1 * (i % 2 === 0 ? 1 : -1),
              y: Math.random() * 200 - 100 + mousePosition.y * 0.1 * (i % 2 === 0 ? -1 : 1),
              opacity: [0.4, 0.8, 0.4],
              scale: [0.8, 1.2, 0.8]
            }} transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              repeatType: 'reverse'
            }} />)}
            </motion.div>
          </motion.div>
        </div>
      </div>
      {/* Scroll indicator */}
      <motion.div className="absolute bottom-10 left-1/2 transform -translate-x-1/2" initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      delay: 1.5,
      duration: 0.6
    }}>
        <motion.div animate={{
        y: [0, 10, 0]
      }} transition={{
        repeat: Infinity,
        duration: 1.5
      }} className="flex flex-col items-center">
          <span className="text-[#5c6d5c] text-sm mb-2">Scroll Down</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5L12 19" stroke="#5c6d5c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M19 12L12 19L5 12" stroke="#5c6d5c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </motion.div>
    </section>;
};
export default Hero;