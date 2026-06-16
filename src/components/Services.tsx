import { motion } from 'framer-motion';

export default function Services() {
  const solutions = [
    {
      title: "Water Treatment",
      desc: "We provide comprehensive water treatment solutions, ensuring safe and clean drinking water for communities.",
      accent: "border-mesBlue"
    },
    {
      title: "Waste water Treatment",
      desc: "Our advanced wastewater treatment processes turn used water into a valuable resource, protecting our environment.",
      accent: "border-mesGreen"
    },
    {
      title: "Waste Management",
      desc: "We offer sustainable waste management solutions, including responsible disposal.",
      accent: "border-mesBlue"
    }
  ];

  const categories = [
    { title: "Potable Water Treatment Plant", items: ["Complete Plants", "Back Wash Recycling", "Compact Unit", "Sludge Mechnical Dewatering Systems"] },
    { title: "Municipal Wastewater Treatment Plants", items: ["Complete Plants", "Compact Unit", "Sludge Mechanical Dewatering"] },
    { title: "Waste Management", items: ["Bio-gas generation", "Fertilizer"] },
    { title: "Instrumentation", items: ["Water Quality Measurements", "Flow Metering"] }
  ];

  return (
    <section id="solutions" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Solutions We Provide */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-mesBlue mb-4">Solutions We Provide</h2>
          <div className="w-24 h-1.5 bg-mesGreen mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {solutions.map((sol, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.2 }} className={`bg-white rounded-2xl p-8 shadow-md border-t-4 ${sol.accent}`}>
              <h3 className="text-2xl font-bold text-mesBlue mb-4">{sol.title}</h3>
              <p className="text-gray-600 leading-relaxed">{sol.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Categories / Equipment Supply */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h4 className="font-bold text-mesGreen mb-4 text-lg border-b pb-2">{cat.title}</h4>
              <ul className="space-y-2">
                {cat.items.map((item, i) => (
                  <li key={i} className="text-gray-600 text-sm flex items-center">
                    <span className="text-mesBlue mr-2">•</span> {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}