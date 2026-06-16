import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <h2 className="text-4xl font-extrabold text-mesBlue mb-6 tracking-tight">Our Purpose</h2>
            <div className="w-20 h-1.5 bg-mesGreen mb-6 rounded-full"></div>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
              With a growing population and scarcity resources, not sure of water, wastewater, and waste management can be challenging.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              At Magna Environmental Solutions, our commitment to future through innovative solutions for water, wastewater, and waste management. Ensure health communities. We are dedicated to developing and implementing technologies that address these challenges while protecting the environment for generations to come.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="bg-gray-50 p-10 rounded-3xl border border-gray-100 shadow-lg relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-mesGreen/10 rounded-bl-full"></div>
            <h3 className="text-3xl font-bold text-mesBlue mb-4">The Challenge: <br/><span className="text-mesGreen">A World in Need</span></h3>
            <div className="mt-8">
              <h4 className="text-xl font-bold text-gray-800 mb-2">MES Solutions</h4>
              <p className="text-gray-600">
                Magna Environmental Solutions Specialized in Water, wastewater, and Waste management technologies.
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}