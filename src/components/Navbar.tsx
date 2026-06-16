import logo from '../assets/mes-logo.png'; 
import { motion, AnimatePresence } from 'framer-motion';
import React, { useState } from 'react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'products', label: 'Products' }
  ];

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, linkId: string) => {
    e.preventDefault(); 
    setIsMobileMenuOpen(false); 

    const targetId = linkId === 'services' ? 'solutions' : linkId;
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav className="fixed w-full top-0 z-50 shadow-lg">
      
      {/* Background Container */}
      <div className="absolute top-0 left-0 w-full h-20 bg-mesBlue overflow-hidden z-0">
        <motion.div
          className="absolute inset-0 z-0"
          style={{
            background: "linear-gradient(270deg, #1E488F, #2E8B57, #153263, #1E488F)",
            backgroundSize: "300% 300%",
          }}
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        />

        <div className="absolute inset-0 z-0 pointer-events-none flex items-center overflow-hidden mix-blend-overlay opacity-30">
          <motion.div
            className="absolute w-[200%] h-[150%] flex"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 8, repeat: Infinity }}
          >
            <svg className="w-1/2 h-full" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 60C200 100 400 20 600 60C800 100 1000 20 1200 60V120H0V60Z" fill="#ffffff" />
            </svg>
            <svg className="w-1/2 h-full" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 60C200 100 400 20 600 60C800 100 1000 20 1200 60V120H0V60Z" fill="#ffffff" />
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Foreground Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0 flex items-center gap-3"
          >
             <div className="bg-white p-1.5 rounded-lg shadow-sm">
               <img src={logo} alt="MES Logo" className="h-9 w-auto object-contain" />
             </div>
             <div className="flex flex-col justify-center">
               <span className="font-bold text-2xl md:text-3xl text-white tracking-wide drop-shadow-md leading-none">
                 MES
               </span>
               <span className="text-[0.6rem] md:text-[0.7rem] text-blue-100 font-semibold tracking-wider mt-1 leading-none whitespace-nowrap">
                 Magna Environmental Solutions
               </span>
             </div>
          </motion.div>
          
          {/* Desktop Links (Changed to lg:flex to fix the half-screen bug) */}
          <div className="hidden lg:flex space-x-1 items-center">
            {links.map((link) => (
              <motion.a 
                key={link.id}
                href={`#${link.id}`} 
                onClick={(e) => handleSmoothScroll(e, link.id)} 
                className="relative px-4 py-2 text-white/90 font-medium group rounded-lg overflow-hidden transition-colors whitespace-nowrap"
                whileHover="hover"
                whileTap={{ opacity: 0.5, scale: 0.95 }} 
              >
                <span className="relative z-10 group-hover:text-mesBlue transition-colors duration-300 drop-shadow-sm font-semibold">
                  {link.label}
                </span>
                
                <motion.div 
                  className="absolute inset-0 bg-white z-0"
                  initial={{ y: "100%", borderRadius: "50% 50% 0 0" }}
                  variants={{
                    hover: { 
                      y: "0%", 
                      borderRadius: "0% 0% 0 0",
                      transition: { type: "tween", ease: "easeOut", duration: 0.3 }
                    }
                  }}
                />
              </motion.a>
            ))}
            
            <div className="pl-2">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95, opacity: 0.7 }} 
                href="#contact" 
                onClick={(e) => handleSmoothScroll(e, 'contact')} 
                className="text-mesBlue bg-white font-bold px-5 py-2.5 rounded-lg shadow-lg hover:shadow-xl transition-all whitespace-nowrap"
              >
                Contact Us
              </motion.a>
            </div>
          </div>

          {/* Hamburger Menu Button (Changed to lg:hidden) */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-gray-200 focus:outline-none z-20"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu (Changed to lg:hidden) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden relative z-0 bg-[#1A3F7A] border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 shadow-inner">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleSmoothScroll(e, link.id)}
                  className="block px-4 py-3 text-white font-medium rounded-lg hover:bg-white/10 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="#contact"
                  onClick={(e) => handleSmoothScroll(e, 'contact')}
                  className="block w-full text-center text-mesBlue bg-white font-bold px-6 py-3 rounded-lg shadow-md transition-all"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
}