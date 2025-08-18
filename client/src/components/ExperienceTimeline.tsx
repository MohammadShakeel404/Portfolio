import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiChevronDown, FiChevronUp, FiAward, FiCode, FiSearch } from 'react-icons/fi';

// Types
interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  period: string;
  duration: string;
  description: string;
  achievements: string[];
  technologies: string[];
  icon: string;
  color: string;
  companyUrl?: string;
  location?: string;
}

interface ExperienceTimelineProps {
  initialActiveId?: string | null;
}

interface ExperienceCardProps {
  item: ExperienceItem;
  isActive: boolean;
  onToggle: (id: string) => void;
  index: number;
}

interface SkillTagProps {
  skill: string;
  color: string;
}

interface AchievementItemProps {
  text: string;
  icon: React.ElementType;
}

// Animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.4,
      ease: 'easeOut'
    },
  }),
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
};

const contentVariants = {
  collapsed: { 
    height: 0, 
    opacity: 0,
    transition: { 
      duration: 0.25,
      ease: 'easeInOut' 
    } 
  },
  expanded: { 
    height: 'auto',
    opacity: 1,
    transition: { 
      duration: 0.3,
      ease: 'easeInOut',
      when: 'beforeChildren',
      staggerChildren: 0.05
    }
  }
};

// Utility Components
const getTagClasses = (color: string) => {
  const colorMap: Record<string, string> = {
    'blue': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    'purple': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
    'green': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    'yellow': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    'red': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    'pink': 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300',
    'indigo': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
    'holo-blue': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    'holo-purple': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
    'holo-green': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    'holo-orange': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
    'holo-red': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
  };
  
  return colorMap[color] || colorMap['blue'];
};

const SkillTag: React.FC<SkillTagProps> = memo(({ skill, color }) => (
  <span 
    className={`inline-flex items-center px-2.5 py-1 sm:py-0.5 rounded-full text-[10px] sm:text-xs font-medium mr-2 mb-2 ${getTagClasses(color)} transition-colors duration-200`}
  >
    {skill}
  </span>
));

const AchievementItem: React.FC<AchievementItemProps> = memo(({ text, icon: Icon }) => (
  <motion.li 
    className="flex items-start mb-2"
    initial={{ opacity: 0, x: -5 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.2 }}
  >
    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-400 mt-0.5 mr-2 flex-shrink-0" />
    <span className="text-gray-300 text-xs sm:text-sm leading-relaxed">{text}</span>
  </motion.li>
));

// Main Components
const ExperienceCard: React.FC<ExperienceCardProps> = memo(({ 
  item, 
  isActive, 
  onToggle, 
  index 
}) => {
  const contentRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle(id);
    }
  };

  const getGradient = (index: number) => {
    const gradients = [
      'bg-gradient-to-r from-blue-900/50 to-purple-900/50',
      'bg-gradient-to-r from-purple-900/50 to-pink-900/50',
      'bg-gradient-to-r from-pink-900/50 to-indigo-900/50',
      'bg-gradient-to-r from-indigo-900/50 to-blue-900/50'
    ];
    return gradients[index % gradients.length];
  };

  return (
    <motion.div
      className={`relative p-4 sm:p-6 rounded-xl mb-4 sm:mb-6 overflow-hidden backdrop-blur-sm border border-gray-700/50 shadow-lg ${getGradient(index)}`}
      variants={cardVariants}
      custom={index}
      initial="hidden"
      animate="visible"
      exit="exit"
      layout
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.995 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      <div className="flex flex-col">
        <div 
          className="flex justify-between items-start cursor-pointer group"
          onClick={() => onToggle(item.id)}
          onKeyDown={(e) => handleKeyDown(e, item.id)}
          role="button"
          tabIndex={0}
          aria-expanded={isActive}
          aria-controls={`experience-content-${item.id}`}
          style={{
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          <div className="flex-1">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-blue-500/20 text-blue-400 group-hover:bg-blue-500/30 transition-colors duration-200">
                  <i className={`${item.icon} text-base sm:text-lg`} />
                </div>
              </div>
              <div className="ml-3 sm:ml-4">
                <h3 className="text-base sm:text-lg font-medium text-white leading-tight">{item.title}</h3>
                <div className="flex flex-wrap items-center text-xs sm:text-sm text-gray-300 mt-0.5">
                  <span className="whitespace-nowrap">{item.company}</span>
                  {item.location && (
                    <span className="mx-2">•</span>
                  )}
                  <span className="whitespace-nowrap">{item.location}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="ml-4 flex-shrink-0">
            <div className="flex items-center">
              <span className="text-xs sm:text-sm text-gray-400 mr-2 whitespace-nowrap">{item.period}</span>
              <div className="h-6 w-6 flex items-center justify-center">
                <motion.span
                  initial={false}
                  animate={{ rotate: isActive ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isActive ? (
                    <FiChevronUp className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                  ) : (
                    <FiChevronDown className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                  )}
                </motion.span>
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isActive && (
            <motion.div
              id={`experience-content-${item.id}`}
              initial="collapsed"
              animate="expanded"
              exit="collapsed"
              variants={contentVariants}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-700/50 space-y-3 sm:space-y-4"
            >
              <p className="text-gray-300 text-sm mb-4">{item.description}</p>
              
              {item.achievements && item.achievements.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-white mb-2 flex items-center">
                    <FiAward className="mr-2 text-yellow-400" />
                    Key Achievements
                  </h4>
                  <ul className="space-y-1">
                    {item.achievements.map((achievement, idx) => (
                      <AchievementItem 
                        key={idx} 
                        text={achievement} 
                        icon={FiAward} 
                      />
                    ))}
                  </ul>
                </div>
              )}

              {item.technologies && item.technologies.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-white mb-2 flex items-center">
                    <FiCode className="mr-2 text-blue-400" />
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap">
                    {item.technologies.map((tech, idx) => (
                      <SkillTag 
                        key={idx} 
                        skill={tech} 
                        color="blue" 
                      />
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
});

const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({ 
  initialActiveId = null 
}) => {
  const [activeId, setActiveId] = useState<string | null>(initialActiveId || null);
  const [searchTerm, setSearchTerm] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleToggle = useCallback((id: string) => {
    setActiveId(prevId => (prevId === id ? null : id));
  }, []);

  const filteredItems = experienceItems.filter(item => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      item.title.toLowerCase().includes(searchLower) ||
      item.company.toLowerCase().includes(searchLower) ||
      item.technologies.some((tech: string) => tech.toLowerCase().includes(searchLower)) ||
      item.achievements.some((ach: string) => ach.toLowerCase().includes(searchLower))
    );
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 lg:px-6 py-8 sm:py-10 md:py-12">
      <motion.h2 
        className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-white"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        Work Experience
      </motion.h2>
      
      <motion.div 
        className="mb-6 sm:mb-8 max-w-md mx-auto px-2 sm:px-0"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-9 pr-8 py-2 text-sm sm:text-base border border-gray-700 rounded-lg bg-gray-800/80 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            placeholder="Search experiences..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            ref={searchInputRef}
            aria-label="Search experiences"
          />
          {searchTerm && (
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center focus:outline-none"
              onClick={() => {
                setSearchTerm('');
                searchInputRef.current?.focus();
              }}
              aria-label="Clear search"
            >
              <span className="text-gray-400 hover:text-white transition-colors">
                <svg className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </motion.div>

      <AnimatePresence initial={false}>
        {filteredItems.length > 0 ? (
          <motion.div 
            className="space-y-4 sm:space-y-6"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.05,
                  when: "beforeChildren"
                }
              }
            }}
          >
            {filteredItems.map((item, index) => (
              <ExperienceCard
                key={item.id}
                item={item}
                isActive={activeId === item.id}
                onToggle={handleToggle}
                index={index}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div 
            className="text-center py-10 sm:py-12"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-gray-400">No experiences found matching your search.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Experience data
const experienceItems: ExperienceItem[] = [
  {
    id: "taphubs-pm",
    title: "Project Manager",
    company: "Taphubs",
    companyUrl: "#",
    location: "Remote",
    period: "Feb 2024 - Jan 2025",
    duration: "1 yr",
    description: "Spearheaded the development, management, and marketing of the Taphubs application, leading cross-functional teams to deliver innovative solutions while optimizing business processes and driving growth.",
    achievements: [
      "Led end-to-end development, management, and marketing of the Taphubs application",
      "Applied Agile methodologies, boosting team productivity by 25% and ensuring on-time delivery",
      "Achieved 20% cost savings while maintaining 98% client satisfaction",
      "Directed cross-functional teams (developers, designers, marketers) to align business and user goals",
      "Oversaw talent acquisition, performance reviews, and employee training programs",
      "Delivered a cloud-based employee management system, reducing HR processes by 40%",
      "Improved UI/UX with design mockups, prototyping, and user testing, increasing usability by 30%"
    ],
    technologies: [
      "Project & Team Management",
      "Agile Frameworks (Scrum, Iterative Development)",
      "Business Process Optimization",
      "Risk Management & Cost Control",
      "Stakeholder Communication",
      "Talent Acquisition & Employee Training",
      "Data Analysis & Marketing Optimization",
      "UI/UX Design & Usability Testing",
      "Jira, Asana, Confluence",
      "Figma, Adobe XD",
      "Cloud-based HR systems",
      "Workflow automation",
      "Customer behavior analysis"
    ],
    icon: "fas fa-project-diagram",
    color: "holo-blue"
  },
  {
    id: "knowhere-lead", 
    title: "Team Lead",
    company: "Knowhere Corp",
    companyUrl: "#",
    location: "Remote",
    period: "Aug 2022 - Feb 2024",
    duration: "1 yr 7 mos",
    description: "Led cross-functional development teams in building scalable applications while implementing Agile methodologies and optimizing development workflows.",
    achievements: [
      "Boosted user engagement by 30% with a scalable, responsive web application",
      "Reduced deployment time by 40% and improved stability via CI/CD pipelines",
      "Mentored and trained junior developers, fostering collaboration and innovation",
      "Improved workflows through business process analysis and documentation",
      "Enhanced functionality by integrating third-party APIs and optimizing system performance",
      "Strengthened data security with compliance-focused practices and best standards",
      "Facilitated Agile ceremonies (stand-ups, sprint planning, retrospectives)",
      "Managed project lifecycles end-to-end, consistently meeting deadlines"
    ],
    technologies: [
      "Project & Team Leadership",
      "Agile Development (Scrum, Iterative Improvements)",
      "Process Analysis & Workflow Optimization",
      "Mentorship & Team Collaboration",
      "Task Prioritization & Stakeholder Management",
      "Security & Compliance Best Practices",
      "Performance Analysis & System Optimization",
      "Full Project Lifecycle Management",
      "Notion, Asana",
      "CI/CD Pipelines, Agile Workflows",
      "Third-party API Integration",
      "Data Confidentiality Standards"
    ],
    icon: "fas fa-users",
    color: "holo-purple"
  },
  {
    id: "knowhere-dev",
    title: "Full Stack Developer",
    company: "Knowhere Corp",
    companyUrl: "#",
    location: "Remote",
    period: "Jul 2021 - Aug 2022",
    duration: "1 yr 2 mos",
    description: "Developed full-stack applications with a focus on creating responsive, scalable SaaS products using modern web technologies and cloud services.",
    achievements: [
      "Built responsive, visually appealing user interfaces using HTML, CSS/Bootstrap, and JavaScript",
      "Developed dynamic, interactive applications with React and Vue.js",
      "Designed scalable SaaS products combining React (front-end) with Node.js/Django (back-end)",
      "Improved efficiency by 25% through integration of payment gateways, analytics APIs, and AI-powered chatbots",
      "Designed and optimized databases (MongoDB & MySQL) for performance and scalability",
      "Deployed applications on AWS, Hostinger, Docker, and Kubernetes with a focus on security",
      "Implemented and tested RESTful APIs using Postman for seamless front-end/back-end communication"
    ],
    technologies: [
      "Frontend: HTML, CSS/Bootstrap, JavaScript, React, Vue.js",
      "Backend: Node.js, Django, PHP",
      "APIs & Tools: RESTful APIs, GraphQL, Postman, JSON/AJAX",
      "Databases: MongoDB, MySQL, Supabase",
      "Cloud & DevOps: AWS, Hostinger, Docker, Kubernetes, Serverless",
      "Version Control: Git",
      "Payment Gateway Integration",
      "AI Chatbot Integration"
    ],
    icon: "fas fa-laptop-code",
    color: "holo-green"
  },
  {
    id: "sensible-dev",
    title: "Web Developer",
    company: "Sensible Software Solutions",
    companyUrl: "#",
    location: "Bhilai, C.G",
    period: "Jun 2019 - Jun 2021",
    duration: "2 yrs 1 mo",
    description: "Full-stack web developer focused on creating dynamic, responsive websites and web applications with a strong emphasis on user experience and functionality.",
    achievements: [
      "Developed 10+ dynamic websites using PHP, JavaScript, SQL, and modern frontend technologies",
      "Delivered end-to-end projects including eCommerce, Employee Management, and School/College Management systems",
      "Created 500+ SEO-optimized marketing content pieces, boosting organic traffic by 40%",
      "Designed intuitive UI/UX and translated client requirements into polished website designs",
      "Managed social media accounts for brands, driving significant growth and engagement"
    ],
    technologies: [
      "Frontend: HTML, CSS, Bootstrap, JavaScript",
      "Backend: PHP, SQL, JSON/AJAX",
      "SEO & Content Marketing",
      "Social Media Management",
      "UI/UX Design",
      "Project Management"
    ],
    icon: "fas fa-code",
    color: "holo-orange"
  }
];

export default ExperienceTimeline;
