import { motion } from 'framer-motion';

export default function Projects() {
  const projects = [
    {
      title: "Mostorod Water Treatment Plant",
      description: "Recycling 100,000 m³/d drinking water from filters back wash water.",
      tag: "Water Recycling"
    },
    {
      title: "Abu Rawash STP Sludge Plant",
      description: "Capacity increase to 600,000 m³/d. Producing valuable resources (Electricity, Class A Fertilizer) from 8,000 m³/d of biological sludge.",
      tag: "Sludge Treatment"
    },
    {
      title: "Abu Simbel Water Treatment Plant",
      description: "Designing and constructing a new, resilient drinking water system with a capacity of 7,000 m³/d.",
      tag: "System Design"
    },
    {
      title: "Sarabium Wastewater Plant",
      description: "Upgrade by adding Tertiary Treatment to reuse 150,000 m³/d of wastewater for agricultural purposes.",
      tag: "Tertiary Treatment"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold text-mesBlue mb-4 tracking-tight">Our Mega Projects</h2>
          <div className="w-24 h-1.5 bg-mesGreen mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            A proven track record of delivering massive, sustainable environmental engineering projects across the region.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }} 
              whileHover={{ y: -5 }}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-mesBlue opacity-5 rounded-bl-full group-hover:scale-110 transition-transform duration-500"></div>
              
              <span className="inline-block px-3 py-1 bg-mesGreen/10 text-mesGreen font-semibold text-sm rounded-full mb-4">
                {project.tag}
              </span>
              <h3 className="text-2xl font-bold text-mesBlue mb-3 leading-snug">{project.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}