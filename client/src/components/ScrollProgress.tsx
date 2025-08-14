import { useState, useEffect } from 'react';

export default function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState('hero');
  const [performanceMetrics, setPerformanceMetrics] = useState({
    loadTime: 0,
    interactionTime: 0,
    scrollSpeed: 0
  });

  useEffect(() => {
    const startTime = Date.now();
    let lastScrollTop = 0;
    let lastScrollTime = Date.now();

    const updateProgress = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      
      // Calculate scroll speed
      const currentTime = Date.now();
      const scrollDistance = Math.abs(scrollTop - lastScrollTop);
      const timeDistance = currentTime - lastScrollTime;
      const speed = scrollDistance / (timeDistance || 1) * 10; // pixels per 10ms
      
      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setPerformanceMetrics(prev => ({
        ...prev,
        scrollSpeed: Math.round(speed),
        interactionTime: Math.round((currentTime - startTime) / 1000)
      }));
      
      lastScrollTop = scrollTop;
      lastScrollTime = currentTime;

      // Detect current section
      const sections = ['hero', 'skills', 'experience', 'projects', 'terminal', 'contact'];
      let current = 'hero';
      
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            current = section;
          }
        }
      });
      
      setCurrentSection(current);
    };

    const handleLoad = () => {
      const loadTime = Date.now() - startTime;
      setPerformanceMetrics(prev => ({
        ...prev,
        loadTime: Math.round(loadTime)
      }));
    };

    window.addEventListener('scroll', updateProgress);
    window.addEventListener('load', handleLoad);
    updateProgress();

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  return (
    <>
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-900 z-50" data-testid="scroll-progress-bar">
        <div 
          className="h-full bg-gradient-to-r from-holo-blue via-electric-green to-neon-pink transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>

      {/* Performance Dashboard */}
      <div className="fixed top-4 right-4 z-40">
        <div className="glass-morphism p-4 rounded-lg text-xs space-y-2 w-48" data-testid="performance-dashboard">
          <div className="flex justify-between items-center mb-3">
            <span className="font-space text-holo-blue font-bold">METRICS</span>
            <div className="flex items-center text-electric-green">
              <i className="fas fa-signal mr-1"></i>
              <span>{Math.round(scrollProgress)}%</span>
            </div>
          </div>
          
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-gray-400">Section:</span>
              <span className="text-holo-blue font-mono uppercase">{currentSection}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Load:</span>
              <span className="text-electric-green font-mono">{performanceMetrics.loadTime}ms</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Time:</span>
              <span className="text-neon-pink font-mono">{performanceMetrics.interactionTime}s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Speed:</span>
              <span className="text-yellow-400 font-mono">{performanceMetrics.scrollSpeed}px</span>
            </div>
          </div>

          {/* Mini Navigation */}
          <div className="pt-2 border-t border-gray-800">
            <div className="flex justify-between text-xs">
              {['H', 'S', 'E', 'P', 'T', 'C'].map((letter, index) => {
                const sections = ['hero', 'skills', 'experience', 'projects', 'terminal', 'contact'];
                const isActive = currentSection === sections[index];
                return (
                  <button
                    key={letter}
                    onClick={() => document.getElementById(sections[index])?.scrollIntoView({ behavior: 'smooth' })}
                    className={`w-6 h-6 rounded flex items-center justify-center transition-colors font-mono ${
                      isActive 
                        ? 'bg-holo-blue text-black' 
                        : 'text-gray-400 hover:text-holo-blue'
                    }`}
                    data-testid={`nav-${sections[index]}`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}