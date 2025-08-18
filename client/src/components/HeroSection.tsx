import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useEffect, useState, useRef, useCallback, Suspense, lazy } from 'react';
import type { FC } from 'react';

// Type definitions
interface TypewriterProps {
  phrases: string[];
  speed?: number;
  delay?: number;
}

interface StatItem {
  value: string;
  label: string;
}

interface FloatingElementProps {
  className: string;
  initialY: number;
  delay?: number;
  duration?: number;
  scale?: [number, number, number];
  opacity?: [number, number, number];
  y?: [number, number, number];
}

// Animation variants with proper typing
// Animation variants with proper typing
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0, filter: 'blur(5px)' },
  visible: {
    y: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const floatingVariants: Variants = {
  animate: {
    y: [0, -15, 0],
    transition: {
      duration: 6,
      ease: 'easeInOut',
      repeat: Infinity,
      repeatType: 'reverse' as const,
    },
  },
};

// Dynamic import for heavy components
const Particles = lazy(() => import('./ui/Particles'));

// Loading component for Suspense
const ParticlesFallback = () => (
  <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black" />
);

// Typewriter effect component with proper typing
const Typewriter: React.FC<TypewriterProps> = ({ 
  phrases, 
  speed = 100, 
  delay = 2000 
}) => {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(speed);
  const [loopNum, setLoopNum] = useState(0);
  const currentPhrase = phrases[currentPhraseIndex % phrases.length];

  useEffect(() => {
    const handleTyping = () => {
      if (isDeleting) {
        setDisplayText(currentPhrase.substring(0, displayText.length - 1));
        setTypingSpeed(50);
      } else {
        setDisplayText(currentPhrase.substring(0, displayText.length + 1));
        setTypingSpeed(speed);
      }

      if (!isDeleting && displayText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), delay);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setCurrentPhraseIndex(currentPhraseIndex + 1);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentPhrase, typingSpeed, delay, currentPhraseIndex, loopNum, speed]);

  return <span className="relative">
    {displayText}
    <span className="absolute -right-3 w-1 h-8 bg-holo-blue animate-pulse"></span>
  </span>;
};

// Trust badges component with proper typing
const TrustBadges: React.FC = () => (
  <div className="flex flex-wrap items-center justify-center gap-4 mt-8 opacity-90">
    {['Trusted by 50+ clients', '6+ Years Experience', '100% Client Satisfaction'].map((text, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 + i * 0.1, duration: 0.6 }}
        className="flex items-center gap-2 px-4 py-2 bg-black/30 backdrop-blur-sm rounded-full border border-gray-800"
      >
        <div className="w-2 h-2 rounded-full bg-holo-blue"></div>
        <span className="text-xs text-gray-300 font-mono">{text}</span>
      </motion.div>
    ))}
  </div>
);


const HeroSection: FC = () => {
  const [isMounted, setIsMounted] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const roles = ["PROJECT MANAGER | AI STRATEGIST", "TECH LEAD | TEAM LEAD", "FULL-STACK DEVELOPER", "WEB DEVELOPER"];
  
  // Memoize the stats to prevent unnecessary re-renders
  const stats = useRef<StatItem[]>([
    { value: '6+', label: 'Years Experience' },
    { value: '50+', label: 'Projects Completed' },
    { value: '100%', label: 'Client Satisfaction' },
    { value: '∞', label: 'Passion for Tech' }
  ]).current;

  useEffect(() => {
    setIsMounted(true);
    return () => {
      // Cleanup function
      setIsMounted(false);
    };
  }, []);

  const handleScrollTo = useCallback((id: string) => {
    if (typeof window === 'undefined') return;
    
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  if (!isMounted) {
    return (
      <div 
        className="min-h-screen bg-gradient-to-br from-gray-900 to-black" 
        aria-hidden="true"
      />
    );
  }

  return (
    <section 
      ref={heroRef}
      id="hero" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-900 to-black pt-16 pb-12 sm:pt-20 sm:pb-16 md:pt-24 md:pb-20"
      data-testid="hero-section"
      style={{
        WebkitTapHighlightColor: 'transparent', // Remove tap highlight on mobile
        WebkitOverflowScrolling: 'touch' // Smooth scrolling on iOS
      }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <Suspense fallback={<ParticlesFallback />}>
          <Particles />
        </Suspense>
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/50 to-black/80" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <motion.div 
          className="text-center relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main Heading */}
          <motion.h1 
            className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl font-bold mb-3 sm:mb-4 md:mb-6 leading-tight px-2 sm:px-0 overflow-visible whitespace-nowrap"
            variants={itemVariants}
          >
            <div className="font-space tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
              <div className="whitespace-nowrap">MOHAMMAD</div>
              <div className="whitespace-nowrap">SHAKEEL</div>
              <span className="sr-only">Portfolio</span>
            </div>
          </motion.h1>
          
          {/* Animated Roles */}
          <motion.div 
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light mb-8 sm:mb-10 md:mb-12 min-h-[2.5rem] sm:min-h-[3rem] px-2 sm:px-0"
            variants={itemVariants}
          >
            <div className="text-holo-blue font-mono tracking-tight text-center">
              <Typewriter phrases={roles} speed={100} delay={2000} />
            </div>
          </motion.div>
          
          {/* Description */}
          <motion.p 
            className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8 sm:mb-10 md:mb-12 font-light leading-relaxed px-4 sm:px-6 md:px-8 lg:px-0"
            variants={itemVariants}
          >
            Crafting digital experiences that blend cutting-edge technology with intuitive design.
            <span className="block mt-2 sm:mt-3 text-holo-blue/80">
              6+ years of transforming complex problems into elegant solutions.
            </span>
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center w-full px-4 sm:px-0"
            variants={itemVariants}
          >
            <motion.button 
              whileHover={{ y: -2, boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.3)' }}
              whileTap={{ scale: 0.96 }}
              className="group relative w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-medium sm:font-semibold overflow-hidden transition-all duration-300 active:scale-95"
              onClick={() => handleScrollTo('projects')}
              aria-label="View my projects"
              style={{
                WebkitTapHighlightColor: 'transparent',
              }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl transform group-hover:scale-105 transition-transform duration-300" aria-hidden="true" />
              <span className="relative z-10 flex items-center justify-center gap-2 text-white text-sm sm:text-base">
                <span>View My Work</span>
                <svg 
                  className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </motion.button>
            
            <motion.button 
              whileHover={{ y: -2, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-medium sm:font-semibold border border-gray-700 text-gray-300 hover:text-white transition-colors duration-300 active:scale-95 text-sm sm:text-base"
              onClick={() => handleScrollTo('contact')}
              aria-label="Contact me"
              style={{
                WebkitTapHighlightColor: 'transparent',
              }}
            >
              Let's Connect
            </motion.button>
          </motion.div>
          
          {/* Trust Badges */}
          <TrustBadges />
          
          {/* Stats */}
          <motion.div 
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mt-12 sm:mt-16 max-w-4xl mx-auto px-2 sm:px-4 md:px-6 lg:px-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            {stats.map((stat, i) => (
              <motion.div 
                key={stat.label}
                className="p-3 sm:p-4 bg-black/20 backdrop-blur-sm rounded-xl border border-gray-800 hover:border-blue-500/30 transition-colors duration-300"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1, type: 'spring', stiffness: 300, damping: 20 }}
                style={{
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                <div 
                  className="text-2xl sm:text-3xl font-bold text-blue-400"
                  aria-label={`${stat.value} ${stat.label}`}
                >
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-gray-400 mt-0.5 sm:mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
          
        </motion.div>
      </div>
      
      {/* Floating Elements */}
      <FloatingElement 
        className="top-1/4 left-10 w-4 h-4 bg-blue-400/30"
        initialY={0}
        y={[0, -20, 0]}
        scale={[1, 1.2, 1]}
        opacity={[0.5, 1, 0.5]}
        duration={8}
      />
      
      <FloatingElement 
        className="bottom-1/3 right-20 w-6 h-6 bg-green-400/20"
        initialY={0}
        y={[0, -30, 0]}
        scale={[1, 1.5, 1]}
        opacity={[0.3, 0.7, 0.3]}
        duration={10}
        delay={1}
      />
    </section>
  );
};

// Reusable Floating Element Component
const FloatingElement: React.FC<FloatingElementProps> = ({
  className,
  y = [0, -20, 0],
  scale = [1, 1.2, 1],
  opacity = [0.5, 1, 0.5],
  duration = 8,
  delay = 0
}) => (
  <motion.div 
    className={`absolute rounded-full ${className}`}
    aria-hidden="true"
    animate={{
      y,
      scale,
      opacity
    }}
    transition={{
      duration,
      repeat: Infinity,
      ease: 'easeInOut',
      delay
    }}
  />
);

export default HeroSection;
