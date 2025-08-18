import React, { useState, useCallback, useMemo, useRef, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiChevronUp, FiExternalLink, FiAward, FiCode, FiSearch, FiLayers } from 'react-icons/fi';
import { ErrorBoundary } from 'react-error-boundary';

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

interface ExperienceTimelineState {
  activeId: string | null;
  isLoading: boolean;
  error: Error | null;
  filter: string;
  searchTerm: string;
  experienceItems: ExperienceItem[];
}

// Animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.4
    },
  }),
  exit: { opacity: 0, y: -20 }
};

const contentVariants = {
  collapsed: { 
    height: 0,
    opacity: 0,
    transition: { 
      duration: 0.3,
      ease: 'easeInOut' 
    }
  },
  expanded: { 
    height: 'auto',
    opacity: 1,
    transition: { 
      duration: 0.3,
      ease: 'easeInOut'
    }
  }
};

const getGradient = (index: number): string => {
  const gradients = [
    'from-blue-900/20 to-blue-800/10',
    'from-purple-900/20 to-purple-800/10',
    'from-green-900/20 to-green-800/10',
    'from-yellow-900/20 to-yellow-800/10',
  ];
  return gradients[index % gradients.length];
};

// Utility Components
const SkillTag: React.FC<SkillTagProps> = memo(({ skill, color }) => (
  <span 
    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-${color}-100 text-${color}-800 dark:bg-${color}-900/30 dark:text-${color}-300 mr-2 mb-2`}
  >
    {skill}
  </span>
));

const AchievementItem: React.FC<AchievementItemProps> = memo(({ text, icon: Icon }) => (
  <li className="flex items-start mb-2">
    <Icon className="h-4 w-4 text-blue-400 mt-0.5 mr-2 flex-shrink-0" />
    <span className="text-gray-300 text-sm">{text}</span>
  </li>
));

// Main Components
const ExperienceCard = memo<ExperienceCardProps>(({ item, isActive, onToggle, index }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  
  const handleKeyDown = useCallback((e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle(id);
    }
  }, [onToggle]);

  const gradientClass = useMemo(() => getGradient(index), [index]);

  return (
    <motion.div 
      className={`relative p-6 rounded-xl mb-6 overflow-hidden backdrop-blur-sm border border-gray-700/50 shadow-lg ${gradientClass}`}
      variants={cardVariants}
      custom={index}
      initial="hidden"
      animate="visible"
      exit="exit"
      layout
    >
      <div 
        className="flex flex-col md:flex-row justify-between items-start md:items-center cursor-pointer"
        onClick={() => onToggle(item.id)}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-expanded={isActive}
        aria-controls={`experience-content-${item.id}`}
      >
        <div className="flex-1">
          <div className="flex items-center">
            <div className={`w-3 h-3 rounded-full bg-${item.color}-500 mr-3`}></div>
            <h3 className="text-xl font-bold text-white">
              {item.title}
              {item.companyUrl && (
                <a 
                  href={item.companyUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="ml-2 text-blue-400 hover:text-blue-300 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Open ${item.company} website in new tab`}
                >
                  <FiExternalLink className="inline-block" />
                </a>
              )}
            </h3>
          </div>
          <p className="text-gray-300 mt-1">{item.company} • {item.period}</p>
          {item.location && (
            <p className="text-sm text-gray-400 mt-1">{item.location}</p>
          )}
        </div>
        <div className="flex items-center mt-2 md:mt-0">
          <span className="text-sm text-gray-400 mr-2">{item.duration}</span>
          {isActive ? (
            <FiChevronUp className="text-gray-400" />
          ) : (
            <FiChevronDown className="text-gray-400" />
          )}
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
            className="overflow-hidden"
            ref={contentRef}
          >
            <div className="mt-4 pt-4 border-t border-gray-700/50">
              <p className="text-gray-300 mb-4">{item.description}</p>
              
              {item.achievements && item.achievements.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-400 mb-2 flex items-center">
                    <FiAward className="mr-2" /> Key Achievements
                  </h4>
                  <ul className="space-y-1">
                    {item.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-blue-400 mr-2">•</span>
                        <span className="text-gray-300 text-sm">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {item.technologies && item.technologies.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-gray-400 mb-2 flex items-center">
                    <FiCode className="mr-2" /> Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech, idx) => (
                      <span 
                        key={tech} 
                        className={`px-2.5 py-0.5 rounded-full text-xs font-medium bg-${item.color}-100 text-${item.color}-800 dark:bg-${item.color}-900/30 dark:text-${item.color}-300`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
});

const ExperienceTimeline: React.FC<ExperienceTimelineProps> = memo(({ initialActiveId = null }) => {
  const [state, setState] = useState<ExperienceTimelineState>({
    activeId: initialActiveId,
    isLoading: false,
    error: null,
    filter: 'all',
    searchTerm: '',
    experienceItems: []
  });

  const { activeId, isLoading, error, filter, searchTerm, experienceItems } = state;

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setState(prev => ({
      ...prev,
      searchTerm: e.target.value
    }));
  }, []);

  const handleFilterChange = useCallback((filter: string) => {
    setState(prev => ({
      ...prev,
      filter
    }));
  }, []);

  const toggleAccordion = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      activeId: prev.activeId === id ? null : id
    }));
  }, []);

  const filteredExperiences = useMemo(() => {
    return experienceItems.filter((item) => {
      const matchesFilter = filter === 'all' || item.technologies.some(
        tech => tech.toLowerCase() === filter.toLowerCase()
      );
      
      const matchesSearch = searchTerm === '' || [
        item.title,
        item.company,
        item.description,
        ...item.technologies
      ].some(field => field.toLowerCase().includes(searchTerm.toLowerCase()));
      
      return matchesFilter && matchesSearch;
    });
  }, [experienceItems, filter, searchTerm]);

  return (
    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Search and filter controls */}
      <div className="mb-8 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search experiences..."
            className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={state.searchTerm}
            onChange={handleSearchChange}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleFilterChange('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              state.filter === 'all' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
            }`}
          >
            All
          </button>
          {['JavaScript', 'TypeScript', 'React', 'Next.js'].map(tech => (
            <button
              key={tech}
              onClick={() => handleFilterChange(tech)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                state.filter === tech 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <motion.div 
        className="relative"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
              delayChildren: 0.2
            }
          }
        }}
      >
        <div className="absolute left-1/2 w-0.5 h-full bg-gray-700/50 -translate-x-1/2"></div>
        
        {filteredExperiences.length > 0 ? (
          <div className="relative">
            {filteredExperiences.map((item, index) => (
              <ExperienceCard 
                key={item.id} 
                item={item} 
                isActive={state.activeId === item.id}
                onToggle={toggleAccordion}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-800/30 rounded-xl">
            <svg className="w-16 h-16 mx-auto text-gray-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-medium text-gray-300">No experiences found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your search or filter criteria</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setFilter('all');
              }}
              className="mt-4 px-6 py-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExperienceTimeline;


  return (
    <motion.div 
      className="relative mb-8 w-full"
      initial="hidden"
      animate="visible"
      variants={cardVariants}
      custom={index}
      transition={{ delay: index * 0.1 }}
    >
      {/* Timeline line */}
      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/20 to-purple-500/20" />
      
      {/* Card container */}
      <div className={`relative z-10 w-full ${index % 2 === 0 ? 'md:pr-[calc(50%+2rem)]' : 'md:pl-[calc(50%+2rem)]'}`}>
        {/* Card */}
        <motion.div 
          className={`relative group cursor-pointer overflow-hidden rounded-xl backdrop-blur-sm transition-all duration-300 ${
            isActive ? 'bg-gray-800/70' : 'bg-gray-800/40 hover:bg-gray-800/60'
          }`}
          onClick={() => onToggle(item.id)}
          onKeyDown={(e) => handleKeyDown(e, item.id)}
          role="button"
          tabIndex={0}
          aria-expanded={isActive}
          aria-controls={`experience-${item.id}`}
          whileHover={{ y: -3 }}
        >
          {/* Glow effect */}
          <div className={`absolute inset-0 bg-gradient-to-r ${getGradient(index)} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
          
          {/* Card content */}
          <div className="relative p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg bg-${item.color}/10`}>
                    <i className={`${item.icon} text-${item.color} text-xl`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <div className="flex items-center flex-wrap mt-1">
                      {item.companyUrl ? (
                        <a 
                          href={item.companyUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:underline flex items-center text-sm"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {item.company}
                          <FiExternalLink className="ml-1" size={12} />
                        </a>
                      ) : (
                        <span className="text-gray-300 text-sm">{item.company}</span>
                      )}
                      {item.location && (
                        <span className="text-gray-500 text-xs ml-2">• {item.location}</span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 flex items-center text-xs text-gray-400">
                  <span className="inline-flex items-center">
                    <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {item.period}
                  </span>
                  <span className="mx-2">•</span>
                  <span className="inline-flex items-center">
                    <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {item.duration}
                  </span>
                </div>
                
                <p className="mt-3 text-gray-300 text-sm line-clamp-2">{item.description}</p>
                
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.technologies.slice(0, 3).map((tech, idx) => (
                    <SkillTag key={idx} skill={tech} color={item.color} />
                  ))}
                  {item.technologies.length > 3 && (
                    <span className="inline-block px-2 py-1 text-xs text-gray-400">
                      +{item.technologies.length - 3} more
                    </span>
                  )}
                </div>
              </div>
              
              <button 
                className={`ml-4 p-1.5 rounded-full transition-colors ${isActive ? 'bg-gray-700 text-white' : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'}`}
                aria-label={isActive ? 'Collapse details' : 'Expand details'}
              >
                {isActive ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
              </button>
            </div>
            
            {/* Animated content */}
            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={contentVariants}
                  className="overflow-hidden"
                >
                  <div ref={contentRef} className="pt-4 mt-4 border-t border-gray-700/50">
                    {item.achievements.length > 0 && (
                      <div className="mb-6">
                        <h4 className="flex items-center text-sm font-medium text-white mb-3">
                          <FiAward className="mr-2 text-yellow-400" />
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {item.achievements.map((achievement, idx) => (
                            <AchievementItem 
                              key={idx} 
                              text={achievement} 
                              icon={idx % 2 === 0 ? FiCode : FiLayers} 
                            />
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {item.technologies.length > 0 && (
                      <div>
                        <h4 className="flex items-center text-sm font-medium text-white mb-3">
                          <svg className="w-4 h-4 mr-2 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          Technologies Used
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {item.technologies.map((tech, idx) => (
                            <SkillTag key={idx} skill={tech} color={item.color} />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
      </div>
      
      {/* Card hover effect */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
    </motion.div>
    
    {/* Timeline dot */}
    <div className={`hidden md:flex absolute top-6 w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 border-4 border-gray-900 z-10 ${
      index % 2 === 0 ? 'right-[-2px] md:right-[calc(50%-2rem)]' : 'left-[-2px] md:left-[calc(50%-2rem)]'
    }`}>
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 animate-ping opacity-20" />
    </div>
  </div>
</motion.div>
);

ExperienceCard.displayName = 'ExperienceCard';

const Section = ({ children, className = '', ...props }: { children: React.ReactNode; className?: string; [key: string]: any }) => (
  <section className={`py-12 px-4 sm:px-6 lg:px-8 ${className}`} {...props}>
    {children}
  </section>
);

const ErrorFallback = ({ error, resetErrorBoundary }: { error: Error; resetErrorBoundary: () => void }) => (
  <div className="bg-red-900/20 border border-red-700 rounded-lg p-4 my-4">
    <p className="text-red-300 font-medium">Something went wrong:</p>
    <pre className="text-red-200 text-sm mt-2">{error.message}</pre>
    <button
      onClick={resetErrorBoundary}
      className="mt-4 px-6 py-2 bg-red-600/20 text-red-300 rounded-lg hover:bg-red-600/30 transition-colors"
    >
      Try again
    </button>
  </div>
);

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

interface ExperienceTimelineState {
  activeId: string | null;
  isLoading: boolean;
  error: Error | null;
  filter: string;
  searchTerm: string;
  experienceItems: ExperienceItem[];
}

interface ExperienceCardProps {
  item: ExperienceItem;
  isActive: boolean;
  onToggle: (id: string) => void;
  index: number;
}

interface ExperienceTimelineProps {
  initialActiveId?: string | null;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.4
    }
  }),
  exit: { opacity: 0, y: -20 }
};

const contentVariants = {
  collapsed: { height: 0, opacity: 0 },
  expanded: {
    height: 'auto',
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: 'easeInOut'
    }
  }
};

const getGradient = (index: number) => {
  const gradients = [
    'from-blue-900/30 to-blue-800/10',
    'from-purple-900/30 to-purple-800/10',
    'from-teal-900/30 to-teal-800/10',
    'from-amber-900/30 to-amber-800/10'
  ];
  return gradients[index % gradients.length];
    
    const matchesFilter = state.filter === 'all' || 
      item.technologies.some(tech => 
        tech.toLowerCase() === state.filter.toLowerCase()
      );
    
    return matchesSearch && matchesFilter;
  });
}, [sampleExperienceItems, state.searchTerm, state.filter]);

const allTechnologies = useMemo(() => {
  const techSet = new Set<string>();
  sampleExperienceItems.forEach(item => {
    item.technologies.forEach(tech => techSet.add(tech));
  });
  return Array.from(techSet).sort();
}, [sampleExperienceItems]);

useEffect(() => {
  // Simulate loading data
  setState((prev: ExperienceTimelineState) => ({ ...prev, isLoading: true }));
  
  const timer = setTimeout(() => {
    try {
      setState((prev: ExperienceTimelineState) => ({
        ...prev,
        isLoading: false,
        experienceItems: sampleExperienceItems,
        error: null
      }));
    } catch (err) {
      setState((prev: ExperienceTimelineState) => ({
        ...prev,
        isLoading: false,
        error: err instanceof Error ? err : new Error('Failed to load experience items')
      }));
    }
  }, 500);

  return () => clearTimeout(timer);
}, [sampleExperienceItems]);
        <p className="text-gray-400">{state.error.message}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  if (state.error) {
    return (
      <div className="text-center py-12 bg-red-900/20 rounded-xl">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="text-xl font-medium text-red-400">Error Loading Experience</h3>
        <p className="text-gray-400 mt-2 max-w-md mx-auto">
          {state.error.message || 'An unknown error occurred while loading the experience section.'}
        </p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 px-6 py-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30 transition-colors"
          aria-label="Retry loading experience"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="relative py-16 md:py-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-gray-950">
          <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_100%_200px,#3b82f61a,transparent)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_600px_at_left_300px,#8b5cf61a,transparent)]"></div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-400 bg-blue-400/10 rounded-full mb-4">
            Professional Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            My <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Work Experience</span>
          </h2>
          <p className="text-gray-400 text-lg">
            A timeline of my professional journey, highlighting key roles, responsibilities, and achievements.
          </p>
        </div>
        
        {/* Filters and search */}
        <div className="mb-12 flex flex-col sm:flex-row gap-4 justify-between items-stretch">
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search experiences..."
              className="block w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
              value={state.searchTerm}
              onChange={handleSearchChange}
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleFilterChange('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                state.filter === 'all' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              All
            </button>
            {allTechnologies.slice(0, 4).map((tech: string) => (
              <button
                key={tech}
                onClick={() => handleFilterChange(tech)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  state.filter === tech 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {tech}
              </button>
            ))}
            {allTechnologies.length > 4 && (
              <div className="relative group">
                <button className="px-4 py-2 bg-gray-800 text-gray-300 hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors">
                  More
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg py-1 z-20 hidden group-hover:grid grid-cols-2 gap-1 p-1">
                  {allTechnologies.slice(4).map((tech) => (
                    <button
                      key={tech}
                      onClick={() => setFilter(tech === filter ? null : tech)}
                      className={`px-3 py-1.5 text-xs text-left rounded-md transition-colors ${
                        filter === tech 
                          ? 'bg-blue-600 text-white' 
                          : 'text-gray-300 hover:bg-gray-700'
                      }`}
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Timeline */}
        {filteredExperiences.length > 0 ? (
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/20 to-purple-500/20" />
            
            <div className="space-y-8">
              {filteredExperiences.map((item, index) => (
                <ErrorBoundary 
                  key={item.id} 
                  <ExperienceCard 
                    item={item} 
                    isActive={state.activeId === item.id}
                    onToggle={toggleAccordion}
                    index={index}
                    aria-live="polite"
                  />
                </ReactErrorBoundary>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-800/30 rounded-xl">
            <svg className="w-16 h-16 mx-auto text-gray-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-medium text-gray-300">No experiences found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your search or filter criteria</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setFilter('all');
              }}
              className="mt-4 px-6 py-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
