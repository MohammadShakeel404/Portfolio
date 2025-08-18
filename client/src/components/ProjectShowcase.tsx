import { useState, useCallback, useMemo, lazy, Suspense, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  achievements: string[];
  technologies: string[];
  color: string;
  icon: string;
  image: string;
  liveDemo: string;
  github: string;
  year: number;
}

const projects: Project[] = [
  {
    id: "mansion-ecommerce",
    title: "MANSION E-commerce Platform",
    category: "E-commerce Development",
    description: "A full-featured e-commerce platform with product management, cart functionality, and secure payment processing.",
    achievements: [
      "Integrated multiple payment gateways with 99.9% uptime",
      "Reduced cart abandonment by 30% with optimized checkout flow",
      "Scaled to handle 10,000+ daily active users"
    ],
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "AWS"],
    color: "indigo-500",
    icon: "fas fa-shopping-cart",
    image: "https://source.unsplash.com/random/800x600/?ecommerce,shopping",
    liveDemo: "#",
    github: "#",
    year: 2024
  },
  {
    id: "aidocity",
    title: "AIDOCITY - Home Services Platform",
    category: "Service Marketplace",
    description: "A comprehensive platform connecting users with home service professionals for various needs.",
    achievements: [
      "Onboarded 500+ verified service providers",
      "Reduced service booking time by 60%",
      "Implemented real-time tracking and scheduling"
    ],
    technologies: ["React Native", "Firebase", "Google Maps API", "Node.js"],
    color: "blue-500",
    icon: "fas fa-home",
    image: "https://source.unsplash.com/random/800x600/?home,services",
    liveDemo: "#",
    github: "#",
    year: 2024
  },
  {
    id: "living360-interior",
    title: "Living 360 - AR Interior Design",
    category: "AR/VR Solution",
    description: "An interior design platform with AR view and AI designer for real-time design visualization.",
    achievements: [
      "Integrated AR for real-time room visualization",
      "AI-powered design suggestions increased conversion by 45%",
      "Reduced design approval time by 70%"
    ],
    technologies: ["Three.js", "AR.js", "React", "Node.js", "TensorFlow"],
    color: "teal-500",
    icon: "fas fa-vr-cardboard",
    image: "https://source.unsplash.com/random/800x600/?interior,design",
    liveDemo: "#",
    github: "#",
    year: 2024
  },
  {
    id: "ar-creative-interiors",
    title: "AR Creative Interiors",
    category: "Interior Design",
    description: "A modern interior design website with portfolio showcase and client management system.",
    achievements: [
      "Showcased 200+ design projects",
      "Integrated 3D room planning tools",
      "Increased client inquiries by 65%"
    ],
    technologies: ["Next.js", "Three.js", "MongoDB", "Tailwind CSS"],
    color: "amber-500",
    icon: "fas fa-couch",
    image: "https://source.unsplash.com/random/800x600/?interior,decor",
    liveDemo: "#",
    github: "#",
    year: 2023
  },
  {
    id: "knowherr-corp",
    title: "Knowhere Corp Website",
    category: "Corporate Website",
    description: "A professional corporate website with company information, services, and contact management.",
    achievements: [
      "Improved page load speed by 40%",
      "Mobile-first responsive design",
      "Integrated contact form with 95% success rate"
    ],
    technologies: ["React", "Gatsby", "Contentful", "Netlify"],
    color: "gray-600",
    icon: "fas fa-building",
    image: "https://source.unsplash.com/random/800x600/?corporate,office",
    liveDemo: "#",
    github: "#",
    year: 2023
  },
  {
    id: "tv-repair-service",
    title: "TV Repair Service Portal",
    category: "Service Booking",
    description: "An online platform for scheduling TV repair services with real-time technician tracking.",
    achievements: [
      "Reduced service scheduling time by 75%",
      "Automated appointment reminders",
      "Integrated payment processing"
    ],
    technologies: ["Vue.js", "Node.js", "MongoDB", "Stripe"],
    color: "purple-500",
    icon: "fas fa-tv",
    image: "https://source.unsplash.com/random/800x600/?television,repair",
    liveDemo: "#",
    github: "#",
    year: 2023
  },
  {
    id: "ai-sales-predictor",
    title: "AI Sales Prediction Model",
    category: "AI/ML Solution",
    description: "Advanced machine learning model that predicts sales trends and customer purchasing behavior with high accuracy.",
    achievements: [
      "Achieved 92% prediction accuracy on test data",
      "Reduced inventory costs by 30% through better demand forecasting",
      "Integrated real-time data processing for up-to-date predictions"
    ],
    technologies: ["Python", "TensorFlow", "scikit-learn", "Pandas", "Docker"],
    color: "pink-500",
    icon: "fas fa-chart-line",
    image: "https://source.unsplash.com/random/800x600/?ai,analytics",
    liveDemo: "#",
    github: "#",
    year: 2024
  },
  {
    id: "persona-ai",
    title: "Persona AI - Personalized Chat Assistant",
    category: "AI Chatbot",
    description: "An intelligent chatbot that learns user preferences and adapts responses for personalized interactions.",
    achievements: [
      "Natural language understanding with 95% accuracy",
      "Context-aware conversations with memory retention",
      "Supports multiple languages and learning from interactions"
    ],
    technologies: ["Python", "GPT-4", "RASA", "React", "WebSockets"],
    color: "indigo-500",
    icon: "fas fa-robot",
    image: "https://source.unsplash.com/random/800x600/?ai,chatbot",
    liveDemo: "#",
    github: "#",
    year: 2024
  }
];

interface ProjectCardProps {
  project: Project;
  isExpanded: boolean;
  onToggle: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, isExpanded, onToggle }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const handleImageError = useCallback(() => setImageError(true), []);
  const handleImageLoad = useCallback(() => setImageLoaded(true), []);

  const handleKeyDown = (e: React.KeyboardEvent, callback: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      callback();
    }
  };
  
  // Dynamic gradient based on project color
  const getGradient = (color: string) => {
    const gradients = {
      'blue-500': 'from-blue-500/10 via-blue-500/5 to-transparent',
      'green-500': 'from-green-500/10 via-green-500/5 to-transparent',
      'purple-500': 'from-purple-500/10 via-purple-500/5 to-transparent',
      'yellow-500': 'from-yellow-500/10 via-yellow-500/5 to-transparent',
    };
    return gradients[color as keyof typeof gradients] || 'from-gray-500/10 to-transparent';
  };

  return (
    <motion.div
      className="relative group bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm border border-gray-700/30 hover:border-gray-600/50 transition-all duration-500"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20, mass: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Animated gradient overlay */}
      <motion.div 
        className={`absolute inset-0 ${getGradient(project.color)} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
        animate={{ 
          backgroundPosition: isHovered ? ['0% 0%', '100% 100%'] : '0% 0%',
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity, 
          repeatType: 'reverse',
          ease: 'linear'
        }}
      />
      
      {/* Glow effect */}
      <div className="absolute inset-0.5 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500" />
      
      <div className="relative h-48 sm:h-56 bg-gray-900/50 overflow-hidden">
        {/* Image loading skeleton */}
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 animate-pulse" />
        )}
        
        {/* Project image */}
        <motion.img
          src={imageError ? 'https://via.placeholder.com/800x600/1a1b1e/ffffff?text=No+Image' : project.image}
          alt={`${project.title} project`}
          className={`w-full h-full object-cover transition-all duration-700 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          } ${isHovered ? 'scale-105' : 'scale-100'}`}
          onError={handleImageError}
          onLoad={handleImageLoad}
          loading="lazy"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        
        {/* Project title and category */}
        <div className="absolute bottom-0 left-0 p-5 w-full">
          <motion.h3 
            className="text-xl sm:text-2xl font-bold text-white mb-1"
            initial={{ y: 0 }}
            animate={{ y: isHovered ? -5 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {project.title}
          </motion.h3>
          <motion.p 
            className="text-xs sm:text-sm text-gray-300 opacity-90"
            initial={{ y: 0, opacity: 0.9 }}
            animate={{ 
              y: isHovered ? -3 : 0,
              opacity: isHovered ? 1 : 0.9
            }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            {project.category}
          </motion.p>
        </div>
        
        {/* Action buttons */}
        <motion.div 
          className="absolute top-4 right-4 flex gap-2"
          initial={{ y: -10, opacity: 0 }}
          animate={{ 
            y: isHovered ? 0 : -10, 
            opacity: isHovered ? 1 : 0 
          }}
          transition={{ duration: 0.3 }}
        >
          <a 
            href={project.github} 
            target="_blank" 
            rel="noopener noreferrer nofollow"
            className="w-9 h-9 bg-black/70 hover:bg-black/90 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-sm hover:scale-110 hover:shadow-lg hover:shadow-blue-500/20"
            aria-label={`View ${project.title} on GitHub`}
            onClick={(e) => e.stopPropagation()}
          >
            <i className="fab fa-github text-base" />
          </a>
          <a 
            href={project.liveDemo} 
            target="_blank" 
            rel="noopener noreferrer nofollow"
            className="w-9 h-9 bg-black/70 hover:bg-black/90 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-sm hover:scale-110 hover:shadow-lg hover:shadow-purple-500/20"
            aria-label={`View ${project.title} live demo`}
            onClick={(e) => e.stopPropagation()}
          >
            <i className="fas fa-external-link-alt text-sm" />
          </a>
        </motion.div>
      </div>
      
      <div className="p-5 sm:p-6">
        <motion.p 
          className="text-sm sm:text-[15px] text-gray-300 mb-4 sm:mb-5 leading-relaxed"
          initial={{ opacity: 0.9 }}
          animate={{ opacity: isHovered ? 1 : 0.9 }}
          transition={{ duration: 0.3 }}
        >
          {project.description}
        </motion.p>
        
        <motion.div 
          className="flex flex-wrap gap-2 mb-4 sm:mb-5"
          initial={{ opacity: 0.9 }}
          animate={{ opacity: isHovered ? 1 : 0.9 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {project.technologies.map((tech, idx) => (
            <motion.span 
              key={idx}
              className={`px-3 py-1.5 text-xs sm:text-[13px] rounded-full bg-${project.color}/10 text-${project.color} border border-${project.color}/20 backdrop-blur-sm`}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: `rgba(var(--${project.color}-rgb), 0.2)`,
                boxShadow: `0 0 10px rgba(var(--${project.color}-rgb), 0.2)`
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
        
        <motion.div 
          className="relative"
          initial={{ opacity: 0.9 }}
          animate={{ opacity: isHovered ? 1 : 0.9 }}
          transition={{ duration: 0.3, delay: 0.15 }}
        >
          <motion.button 
            onClick={() => onToggle(project.id)}
            className="w-full py-2.5 px-4 text-center text-sm font-medium text-white hover:text-white transition-all rounded-lg group relative overflow-hidden"
            whileHover={{ 
              background: `linear-gradient(90deg, 
                rgba(var(--${project.color}-rgb), 0.1) 0%, 
                rgba(var(--${project.color}-rgb), 0.2) 100%)`,
              boxShadow: `0 4px 15px -5px rgba(var(--${project.color}-rgb), 0.2)`
            }}
            whileTap={{ scale: 0.98 }}
            aria-expanded={isExpanded}
            aria-controls={`project-details-${project.id}`}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {isExpanded ? 'Show Less' : 'View Project Details'}
              <motion.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <i className={`fas fa-chevron-down text-xs transition-transform ${
                  isHovered ? 'translate-y-0.5' : ''
                }`} />
              </motion.span>
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
        </motion.div>
        
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              id={`project-details-${project.id}`}
              initial="collapsed"
              animate="open"
              exit="collapsed"
              variants={{
                open: { opacity: 1, height: 'auto' },
                collapsed: { opacity: 0, height: 0 }
              }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="mt-4 pt-4 border-t border-gray-700/50">
                <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center">
                  <i className="fas fa-trophy text-yellow-400 mr-2" />
                  Key Achievements
                </h4>
                <ul className="space-y-2.5">
                  {project.achievements.map((achievement, idx) => (
                    <motion.li 
                      key={idx} 
                      className="flex items-start"
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <span className="text-blue-400 mr-2 mt-1.5">▹</span>
                      <span className="text-gray-300 text-sm leading-relaxed">{achievement}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const ProjectShowcase: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredProjects = useMemo(() => 
    filter === 'all' 
      ? projects 
      : projects.filter(project => 
          project.category.toLowerCase().includes(filter.toLowerCase())
        ),
    [filter]
  );

  const toggleProject = useCallback((id: string) => {
    setSelectedProject(prev => prev === id ? null : id);
  }, []);

  const categories = useMemo(() => {
    const allCategories = projects.map(p => p.category);
    return ['all', ...new Set(allCategories)];
  }, []);

  if (!isClient) {
    return (
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="h-10 bg-gray-800/50 rounded-lg w-64 mx-auto mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-800/30 rounded-xl h-96 animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8" id="projects">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Featured Projects</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full" />
        </motion.div>
        
        <motion.div 
          className="flex flex-wrap justify-center gap-2 mb-8 sm:mb-10 px-2 sm:px-0 overflow-x-auto pb-2 -mx-2 sm:mx-0"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setFilter(category)}
              className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                filter === category
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700/50'
              }`}
            >
              {category === 'all' ? 'All Projects' : category}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence>
          {filteredProjects.length > 0 ? (
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                    when: "beforeChildren"
                  }
                }
              }}
            >
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isExpanded={selectedProject === project.id}
                  onToggle={toggleProject}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              className="text-center py-12 sm:py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-gray-400 mb-4">
                <i className="fas fa-inbox text-4xl opacity-50" />
              </div>
              <p className="text-gray-400">No projects found matching your filter.</p>
              <button 
                onClick={() => setFilter('all')}
                className="mt-3 text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProjectShowcase;
