import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="pt-24 pb-12 bg-mesBlue text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="text-2xl font-bold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4 text-blue-100">
              <li className="flex items-start"><span className="text-mesGreen mr-3 font-bold">📍</span> 13 Abd El-Khalik Tharwat, Marouf, Qasr El Nil, Cairo Governorate 11599</li>
              <li className="flex items-start"><span className="text-mesGreen mr-3 font-bold">📞</span> +201226661170</li>
              <li className="flex items-start"><span className="text-mesGreen mr-3 font-bold">✉️</span> info@magnaenviro.com</li>
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <h3 className="text-2xl font-bold text-white mb-6">Company</h3>
            <ul className="space-y-3 text-blue-100">
              <li><a href="#about" className="hover:text-mesGreen transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-mesGreen transition-colors">Contact Us</a></li>
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
            <h3 className="text-2xl font-bold text-white mb-6">Services</h3>
            <ul className="space-y-3 text-blue-100">
              <li><a href="#solutions" className="hover:text-mesGreen transition-colors">Equipment Supply</a></li>
              <li><a href="#solutions" className="hover:text-mesGreen transition-colors">Potable Water TP</a></li>
              <li><a href="#solutions" className="hover:text-mesGreen transition-colors">Municipal wastewater TP</a></li>
              <li><a href="#solutions" className="hover:text-mesGreen transition-colors">Waste management</a></li>
            </ul>
          </motion.div>

        </div>
        
        <div className="pt-8 border-t border-white/20 text-center text-blue-200 text-sm">
          <p>All Rights are reserved to MES {new Date().getFullYear()}</p>
        </div>
      </div>
    </section>
  );
}