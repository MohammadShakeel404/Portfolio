import { useEffect } from "react";

export default function ParticleBackground() {
  useEffect(() => {
    const particlesContainer = document.getElementById('particles-container');
    if (!particlesContainer) return;

    function createParticle() {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + 'vw';
      particle.style.animationDelay = Math.random() * 8 + 's';
      particle.style.animationDuration = (Math.random() * 8 + 8) + 's';
      
      particlesContainer.appendChild(particle);
      
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 16000);
    }
    
    // Create particles periodically
    const particleInterval = setInterval(createParticle, 200);

    // Konami Code Easter Egg
    const konamiCode = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
      'KeyB', 'KeyA'
    ];
    let currentSequence: string[] = [];

    function handleKeyDown(e: KeyboardEvent) {
      currentSequence.push(e.code);
      
      if (currentSequence.length > konamiCode.length) {
        currentSequence.shift();
      }
      
      if (currentSequence.join(',') === konamiCode.join(',')) {
        console.log('🎮 KONAMI CODE ACTIVATED! PM Puzzle Game Unlocked!');
        alert('🎮 Easter Egg Activated! PM Puzzle Game Mode Unlocked!');
        currentSequence = [];
        
        // Create special particle effect
        for (let i = 0; i < 20; i++) {
          setTimeout(() => createParticle(), i * 100);
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    
    return () => {
      clearInterval(particleInterval);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div id="particles-container" className="fixed inset-0 pointer-events-none z-0"></div>
  );
}
