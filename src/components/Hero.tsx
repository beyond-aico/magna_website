import { motion } from 'framer-motion';
import heroBg from '../assets/hero-bg.png'; 
import React from 'react';

export default function Hero() {
  
  // Smooth scroll function identical to the one in Navbar
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, targetId: string) => {
    e.preventDefault(); 
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80, // 80px offset so the Navbar doesn't cover the title
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative min-h-[calc(100vh-5rem)] flex items-center mt-20 overflow-hidden bg-gray-50">
      <motion.div 
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 z-0"
      >
        <img src={heroBg} alt="Environment" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-transparent"></div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-6xl font-extrabold text-mesBlue tracking-tight mb-8 leading-tight"
          >
            It is the time to change <br />
            <span className="text-mesGreen">our way of thinking</span> <br />
            about environment
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            {/* Smooth Scrolling "Solutions" Button with Tap Animation */}
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95, opacity: 0.8 }}
              href="#solutions" 
              onClick={(e) => handleSmoothScroll(e, 'solutions')}
              className="bg-mesGreen text-white px-8 py-4 rounded-lg font-bold shadow-lg text-center hover:bg-green-700 transition-all cursor-pointer"
            >
              Solutions We Provide
            </motion.a>
            
            {/* Smooth Scrolling "Who we are" Button with Tap Animation */}
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95, opacity: 0.8 }}
              href="#about" 
              onClick={(e) => handleSmoothScroll(e, 'about')}
              className="bg-mesBlue text-white px-8 py-4 rounded-lg font-bold shadow-lg text-center hover:opacity-90 transition-all cursor-pointer"
            >
              Who we are
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}