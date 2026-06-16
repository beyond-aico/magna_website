import { motion } from 'framer-motion';

export default function Products() {
  const partners = [
    {
      name: "Colubris Cleantech",
      specialty: "Oil-Water Separators & Water Solutions",
      link: "https://www.colubriscleantech.com/int/water-solutions/products/oil-water-separators",
      description: "Advanced separation technologies ensuring maximum efficiency in water purification.",
      accent: "from-blue-50 to-white"
    },
    {
      name: "EconIndustries",
      specialty: "Oily Wastes Applications",
      link: "https://www.econindustries.com/applications/oily-wastes",
      description: "Specialized in hazardous and oily waste treatment using sustainable industrial solutions.",
      accent: "from-green-50 to-white"
    },
    {
      name: "Andritz Group",
      specialty: "Oil and Gas Separation Technologies",
      link: "https://www.andritz.com/",
      description: "Global leaders in supplying plants, equipment, and services for hydropower stations and separation.",
      accent: "from-blue-50 to-white"
    }
  ];

  return (
    <section id="products" className="py-24 bg-gray-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold text-mesBlue mb-4 tracking-tight">Products & International Partners</h2>
          <div className="w-24 h-1.5 bg-mesGreen mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Proud agents of industry-leading global technologies in waste and water management.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }} 
              className={`bg-gradient-to-br ${partner.accent} rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full`}
            >
              <h3 className="text-2xl font-extrabold text-mesBlue mb-2">{partner.name}</h3>
              <p className="text-mesGreen font-semibold mb-4 text-sm uppercase tracking-wide">{partner.specialty}</p>
              <p className="text-gray-600 leading-relaxed mb-8 flex-grow">
                {partner.description}
              </p>
              
              <a 
                href={partner.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center text-mesBlue font-bold hover:text-mesGreen transition-colors group"
              >
                View Products 
                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}