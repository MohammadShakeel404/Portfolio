import { useTypewriter } from "@/hooks/use-typewriter";

export default function HeroSection() {
  const { displayText, isComplete } = useTypewriter("MOHAMMAD SHAKEEL", 100);

  return (
    <section 
      id="hero" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      data-testid="hero-section"
    >
      <div className="text-center z-10 relative">
        <div className="font-space text-sm md:text-base text-holo-blue mb-4 opacity-70">
          SYSTEM_LOADING...
        </div>
        <h1 className="text-4xl md:text-7xl font-bold mb-6">
          <span className="font-space">
            {displayText}
            {!isComplete && <span className="animate-pulse">|</span>}
          </span>
        </h1>
        <div className="text-xl md:text-3xl font-light mb-8">
          <span className="text-holo-blue">PROJECT_ARCHITECT</span> × <span className="text-electric-green">AI_STRATEGIST</span>
        </div>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 font-light">
          Building tomorrow's systems, today. 6+ years orchestrating digital transformation through AI-driven project management.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button 
            className="bg-gradient-to-r from-holo-blue to-holo-blue-dark px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:shadow-holo-blue/50 transition-all duration-300 neon-glow"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            data-testid="button-explore-portfolio"
          >
            Explore Portfolio
          </button>
          <button 
            className="glass-morphism px-8 py-4 rounded-lg font-semibold hover:bg-white hover:bg-opacity-10 transition-all duration-300"
            onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
            data-testid="button-view-experience"
          >
            View Experience
          </button>
        </div>
      </div>
      
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <div className="text-9xl font-space animate-pulse-slow">MS</div>
      </div>
    </section>
  );
}
