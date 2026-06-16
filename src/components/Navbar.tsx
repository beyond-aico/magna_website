import logo from '../assets/mes-logo.png'; 
import { motion } from 'framer-motion';
import React from 'react';

export default function Navbar() {
  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' }, // هنعالج الـ ID ده برمجياً تحت
    { id: 'projects', label: 'Projects' },
    { id: 'products', label: 'Products' }
  ];

  // دالة للنزول الناعم (Smooth/Fading Scroll)
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, linkId: string) => {
    e.preventDefault(); // منع القفزة الفجائية

    // حل مشكلة زرار الخدمات: لو داس على services، نوديه لسيكشن solutions
    const targetId = linkId === 'services' ? 'solutions' : linkId;
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      // النزول بنعومة مع خصم 80 بيكسل (ارتفاع الـ Navbar) عشان ميغطيش على عنوان السيكشن
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav className="fixed w-full top-0 z-50 h-20 overflow-hidden shadow-lg bg-mesBlue">
      
      {/* 1. Deep Water Background Gradient */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          background: "linear-gradient(270deg, #1E488F, #2E8B57, #153263, #1E488F)",
          backgroundSize: "300% 300%",
        }}
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
      />

      {/* 2. Full-height Flowing Waves */}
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

      {/* 3. Foreground Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 h-full">
        <div className="flex justify-between h-full items-center">
          
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0 flex items-center gap-3"
          >
             <div className="bg-white p-1.5 rounded-lg shadow-sm">
               <img src={logo} alt="MES Logo" className="h-9 w-auto object-contain" />
             </div>
             <span className="font-bold text-3xl text-white hidden sm:block tracking-wide drop-shadow-md">
               MES
             </span>
          </motion.div>
          
          {/* Links */}
          <div className="hidden md:flex space-x-2 items-center">
            {links.map((link) => (
              <motion.a 
                key={link.id}
                href={`#${link.id}`} 
                onClick={(e) => handleSmoothScroll(e, link.id)} // إضافة دالة النزول الناعم هنا
                className="relative px-5 py-2 text-white/90 font-medium group rounded-lg overflow-hidden transition-colors"
                whileHover="hover"
                whileTap={{ opacity: 0.5, scale: 0.95 }} // تأثير Fade بسيط عند الضغط
              >
                <span className="relative z-10 group-hover:text-mesBlue transition-colors duration-300 drop-shadow-sm font-semibold">
                  {link.label}
                </span>
                
                {/* Hover Effect */}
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
            
            <div className="pl-4">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95, opacity: 0.7 }} // تأثير النزول الناعم للزرار الرئيسي
                href="#contact" 
                onClick={(e) => handleSmoothScroll(e, 'contact')} // تطبيق نفس الدالة على زرار Contact
                className="text-mesBlue bg-white font-bold px-6 py-2.5 rounded-lg shadow-lg hover:shadow-xl transition-all"
              >
                Contact Us
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}