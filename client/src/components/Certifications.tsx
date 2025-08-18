import { motion } from "framer-motion";
import { useState } from "react";

type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  icon: string;
  category: string;
};

const certificates: Certificate[] = [
  {
    id: "1",
    title: "Agile Project Management",
    issuer: "HP LIFE",
    date: "2023",
    icon: "fas fa-project-diagram",
    category: "project-management"
  },
  {
    id: "2",
    title: "Accenture North America Project Management",
    issuer: "Forage",
    date: "2023",
    icon: "fas fa-briefcase",
    category: "project-management"
  },
  {
    id: "3",
    title: "Jira 7",
    issuer: "MindLuster",
    date: "2023",
    icon: "fab fa-jira",
    category: "project-management"
  },
  {
    id: "4",
    title: "Agile Project Management",
    issuer: "MindLuster",
    date: "2023",
    icon: "fas fa-project-diagram",
    category: "project-management"
  },
  {
    id: "5",
    title: "Scrum Master Essentials",
    issuer: "MindLuster",
    date: "2023",
    icon: "fas fa-scroll",
    category: "project-management"
  },
  {
    id: "6",
    title: "Jira Administration",
    issuer: "MindLuster",
    date: "2023",
    icon: "fab fa-jira",
    category: "project-management"
  },
  {
    id: "7",
    title: "Python Programming",
    issuer: "MindLuster",
    date: "2023",
    icon: "fab fa-python",
    category: "development"
  },
  {
    id: "8",
    title: "SQL",
    issuer: "MindLuster",
    date: "2023",
    icon: "fas fa-database",
    category: "development"
  },
  {
    id: "9",
    title: "Full Stack Web Developer",
    issuer: "Sensible Computers Software Solutions",
    date: "2021",
    icon: "fas fa-laptop-code",
    category: "development"
  }
];

const categories = [
  { id: "all", name: "All Certifications" },
  { id: "project-management", name: "Project Management" },
  { id: "development", name: "Development" }
];

export default function Certifications() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredCertificates = selectedCategory === "all"
    ? certificates
    : certificates.filter(cert => cert.category === selectedCategory);

  return (
    <section id="certifications" className="py-20 relative overflow-hidden bg-gradient-to-b from-gray-900 to-black">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-holo-blue/10 to-holo-purple/10 rounded-full filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-holo-purple/10 to-holo-blue/10 rounded-full filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwMDAwIj48L3JlY3Q+CjxwYXRoIGQ9Ik0wIDBMNCA0Wk00IDBMMCA0WiIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2U9IiMxMTEiPjwvcGF0aD4KPC9zdmc+')] opacity-10"></div>
      </div>

      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-holo-blue font-mono text-sm mb-2 inline-block">MY QUALIFICATIONS</span>
          <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Certifications & Achievements</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-holo-blue to-holo-purple mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Professional credentials that validate my expertise and commitment to continuous learning and professional development.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-holo-blue to-holo-purple text-white shadow-lg shadow-holo-blue/30'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Certificates Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
        >
          {filteredCertificates.map((cert) => (
            <motion.div
              key={cert.id}
              className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-700/50 hover:border-holo-blue/30 relative overflow-hidden group backdrop-blur-sm"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  transition: { 
                    duration: 0.5,
                    ease: [0.4, 0, 0.2, 1]
                  } 
                }
              }}
              whileHover={{ 
                y: -8,
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
              }}
            >
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-holo-blue/5 via-transparent to-holo-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-start mb-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-holo-blue to-holo-purple flex-shrink-0 flex items-center justify-center text-white text-2xl mr-4 shadow-lg shadow-holo-blue/20 group-hover:shadow-holo-blue/40 transition-shadow duration-300">
                    <i className={`${cert.icon} transition-transform duration-300 group-hover:scale-110`}></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-holo-blue transition-colors duration-300">{cert.title}</h3>
                    <p className="text-gray-300 text-sm mt-1">{cert.issuer}</p>
                  </div>
                </div>
                
                <div className="mt-auto pt-4 border-t border-gray-700/50 flex justify-between items-center">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-holo-blue mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm text-gray-300 font-medium">{cert.date}</span>
                  </div>
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-gray-800/80 text-holo-blue border border-holo-blue/30">
                    {cert.category === 'project-management' ? 'Project Management' : 'Development'}
                  </span>
                </div>
              </div>
              
              {/* Glow effect on hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-holo-blue/30 to-holo-purple/30 rounded-2xl opacity-0 group-hover:opacity-100 blur-lg transition duration-300"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
