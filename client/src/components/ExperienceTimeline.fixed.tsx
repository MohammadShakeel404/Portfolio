import React, { useState, useEffect, useCallback, useMemo, u, useEffectseRef, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiChevronDown, 
  FiChevronUp, 
  FiExternalLink, 
  FiAward, 
  FiCode, 
  FiSearch, 
  FiLayers 
} from 'react-icons/fi';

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
  companyUrl: string;
  location: string;
}

interface ExperienceTimelineProps {
  initialActiveId?: string | null;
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

// Sample data - replace with your actual data source
const sampleExperienceItems: ExperienceItem[] = [
  {
    id: '1',
    title: 'Sample Position',
    company: 'Sample Company',
    period: 'Jan 2023 - Present',
    duration: '1+ years',
    description: 'Sample job description',
    achievements: [
      'Achievement 1',
      'Achievement 2',
      'Achievement 3'
    ],
    technologies: ['React', 'TypeScript', 'Node.js'],
    icon: '👨\u200d💻',
    color: 'blue',
    companyUrl: 'https://example.com',
    location: 'Remote'
  },
  // Add more experience items as needed
];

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

  // Load experience data
  useEffect(() => {
    setState(prev => ({ ...prev, isLoading: true }));
    
    const timer = setTimeout(() => {
      try {
        setState(prev => ({
          ...prev,
          isLoading: false,
          experienceItems: sampleExperienceItems,
          error: null
        }));
      } catch (err) {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error: err instanceof Error ? err : new Error('Failed to load experience items')
        }));
      }
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Filter and search logic
  const filteredExperiences = useMemo(() => {
    return experienceItems.filter(item => {
      const matchesSearch = searchTerm === '' || [
        item.title,
        item.company,
        item.description,
        ...item.technologies
      ].some(field => field.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesFilter = filter === 'all' || 
        item.technologies.some(tech => tech.toLowerCase() === filter.toLowerCase());
      
      return matchesSearch && matchesFilter;
    });
  }, [experienceItems, searchTerm, filter]);

  // Get all unique technologies for filter
  const allTechnologies = useMemo(() => {
    const techSet = new Set<string>();
    experienceItems.forEach(item => {
      item.technologies.forEach(tech => techSet.add(tech));
    });
    return Array.from(techSet).sort();
  }, [experienceItems]);

  // Event handlers
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setState(prev => ({
      ...prev,
      searchTerm: e.target.value
    }));
  }, []);

  const handleFilterChange = useCallback((newFilter: string) => {
    setState(prev => ({
      ...prev,
      filter: newFilter
    }));
  }, []);

  const toggleAccordion = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      activeId: prev.activeId === id ? null : id
    }));
  }, []);

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        <span className="sr-only">Loading...</span>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="text-center py-12 bg-red-900/20 rounded-xl">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="text-xl font-medium text-red-400">Error Loading Experience</h3>
        <p className="text-gray-400 mt-2 max-w-md mx-auto">
          {error.message || 'An unknown error occurred while loading the experience section.'}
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
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Professional Experience</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A timeline of my professional journey, highlighting key roles, responsibilities, and achievements.
          </p>
        </div>

        {/* Search and filter */}
        <div className="mb-8">
          <div className="relative max-w-md mx-auto mb-6">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search experiences..."
              className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="Search experiences"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => handleFilterChange('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              All
            </button>
            {allTechnologies.map(tech => (
              <button
                key={tech}
                onClick={() => handleFilterChange(tech)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === tech
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* Experience timeline */}
        <div className="space-y-8">
          <AnimatePresence>
            {filteredExperiences.map((item, index) => (
              <motion.div
                key={item.id}
                custom={index}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={cardVariants}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700/50 hover:border-gray-600 transition-colors"
              >
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full text-left p-6 focus:outline-none"
                  aria-expanded={activeId === item.id}
                  aria-controls={`experience-${item.id}`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">{item.icon}</span>
                        <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      </div>
                      <div className="mt-2 flex flex-wrap items-center text-gray-400 text-sm">
                        <span className="flex items-center">
                          <FiLayers className="mr-1" />
                          {item.company}
                        </span>
                        <span className="mx-2">•</span>
                        <span>{item.period}</span>
                        <span className="mx-2">•</span>
                        <span>{item.location}</span>
                      </div>
                    </div>
                    <div className="ml-4 flex-shrink-0">
                      {activeId === item.id ? (
                        <FiChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <FiChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </div>
                </button>

                <AnimatePresence>
                  {activeId === item.id && (
                    <motion.div
                      id={`experience-${item.id}`}
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                      variants={contentVariants}
                      className="px-6 pb-6 pt-0 border-t border-gray-700/50"
                    >
                      <div className="prose prose-invert max-w-none">
                        <p className="text-gray-300 mb-4">{item.description}</p>
                        
                        <div className="mt-6">
                          <h4 className="flex items-center text-sm font-semibold text-gray-300 mb-3">
                            <FiAward className="mr-2" />
                            Key Achievements
                          </h4>
                          <ul className="space-y-2">
                            {item.achievements.map((achievement, i) => (
                              <li key={i} className="flex items-start">
                                <span className="text-blue-400 mr-2">•</span>
                                <span className="text-gray-300">{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6">
                          <h4 className="flex items-center text-sm font-semibold text-gray-300 mb-3">
                            <FiCode className="mr-2" />
                            Technologies Used
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {item.technologies.map((tech, i) => (
                              <span 
                                key={i}
                                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                                  item.color === 'blue' 
                                    ? 'bg-blue-900/30 text-blue-300' 
                                    : item.color === 'purple'
                                    ? 'bg-purple-900/30 text-purple-300'
                                    : item.color === 'green'
                                    ? 'bg-green-900/30 text-green-300'
                                    : 'bg-yellow-900/30 text-yellow-300'
                                }`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 flex items-center">
                          <a
                            href={item.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors"
                          >
                            Visit Company Website
                            <FiExternalLink className="ml-1" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredExperiences.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">No experiences found matching your criteria.</div>
              <button
                onClick={() => {
                  setState(prev => ({
                    ...prev,
                    searchTerm: '',
                    filter: 'all'
                  }));
                }}
                className="mt-2 px-6 py-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 transition-colors"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

ExperienceTimeline.displayName = 'ExperienceTimeline';

export default ExperienceTimeline;
