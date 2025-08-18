import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const certificates = [
  {
    id: 1,
    title: "Agile Project Management",
    issuer: "HP LIFE",
    date: "2024",
    icon: "fas fa-certificate",
    category: "Project Management"
  },
  {
    id: 2,
    title: "Accenture North America Project Management",
    issuer: "Forage",
    date: "2023",
    icon: "fas fa-award",
    category: "Project Management"
  },
  {
    id: 3,
    title: "Jira 7",
    issuer: "MindLuster",
    date: "2023",
    icon: "fab fa-jira",
    category: "Tools"
  },
  {
    id: 4,
    title: "Agile Project Management",
    issuer: "MindLuster",
    date: "2023",
    icon: "fas fa-project-diagram",
    category: "Project Management"
  },
  {
    id: 5,
    title: "Scrum Master Essentials",
    issuer: "MindLuster",
    date: "2023",
    icon: "fas fa-scroll",
    category: "Agile"
  },
  {
    id: 6,
    title: "Jira Administration",
    issuer: "MindLuster",
    date: "2023",
    icon: "fas fa-cogs",
    category: "Tools"
  },
  {
    id: 7,
    title: "Python Programming",
    issuer: "MindLuster",
    date: "2023",
    icon: "fab fa-python",
    category: "Programming"
  },
  {
    id: 8,
    title: "SQL",
    issuer: "MindLuster",
    date: "2023",
    icon: "fas fa-database",
    category: "Database"
  },
  {
    id: 9,
    title: "Full Stack Web Developer",
    issuer: "Sensible Computers Software Solutions",
    date: "2021",
    icon: "fas fa-laptop-code",
    category: "Web Development"
  }
];

const categories = [
  'All',
  ...Array.from(new Set(certificates.map(cert => cert.category)))
];

const Certificates = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const filteredCertificates = selectedCategory === 'All' 
    ? certificates 
    : certificates.filter(cert => cert.category === selectedCategory);

  return (
    <section id="certificates" className="relative py-20 overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-holo-blue"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: 'blur(60px)',
              opacity: 0.15,
              transform: `scale(${Math.random() * 2 + 1})`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-space font-bold text-transparent bg-clip-text bg-gradient-to-r from-holo-blue to-holo-purple mb-6"
          >
            My Certifications
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Validated expertise through industry-recognized certifications
          </motion.p>
        </div>

        {/* Category Filter */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12 px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-holo-blue text-gray-900 shadow-lg shadow-holo-blue/30'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
          <AnimatePresence>
            {filteredCertificates.map((cert, index) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  transition: { 
                    type: 'spring',
                    stiffness: 100,
                    damping: 15,
                    delay: index * 0.05
                  }
                }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                whileHover={{ 
                  y: -5,
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                  transition: { duration: 0.3 }
                }}
                onHoverStart={() => setHoveredCard(cert.id)}
                onHoverEnd={() => setHoveredCard(null)}
                className="relative group bg-gradient-to-br from-gray-800/50 to-gray-900/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 transition-all duration-300"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-holo-blue/20 to-holo-purple/20 text-holo-blue">
                      <i className={`${cert.icon} text-2xl`}></i>
                    </div>
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-gray-800/80 text-gray-300">
                      {cert.date}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-holo-blue transition-colors duration-300">
                    {cert.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {cert.issuer}
                  </p>
                  
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-700/50">
                    <span className="text-xs font-medium text-holo-blue">
                      {cert.category}
                    </span>
                    <motion.div
                      className="text-holo-blue"
                      animate={hoveredCard === cert.id ? { x: 5 } : { x: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    >
                      <i className="fas fa-arrow-right"></i>
                    </motion.div>
                  </div>
                </div>
                
                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-holo-blue/5 to-holo-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute -right-40 -top-40 w-96 h-96 bg-holo-blue/10 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -left-40 -bottom-40 w-96 h-96 bg-holo-purple/10 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -left-20 top-1/4 w-96 h-96 bg-holo-cyan/10 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
    </section>
  );
};

export default Certificates;
