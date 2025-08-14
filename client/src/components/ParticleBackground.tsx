import { useEffect, useState } from "react";

export default function ParticleBackground() {
  const [scrollSpeed, setScrollSpeed] = useState(0);
  const [lastScrollY, setLastScrollY] = useState(0);
  
  useEffect(() => {
    const particlesContainer = document.getElementById('particles-container');
    if (!particlesContainer) return;

    // Biometric scroll tracking
    let scrollTimer: NodeJS.Timeout;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const speed = Math.abs(currentScrollY - lastScrollY);
      setScrollSpeed(speed);
      setLastScrollY(currentScrollY);
      
      // Reset scroll speed after scrolling stops
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        setScrollSpeed(0);
      }, 150);
      
      // Biometric scroll effect on avatar/elements
      const avatarElements = document.querySelectorAll('.avatar-hologram');
      const opacity = Math.max(0.3, 1 - (speed / 50));
      avatarElements.forEach(el => {
        (el as HTMLElement).style.opacity = opacity.toString();
      });
    };

    function createParticle() {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + 'vw';
      particle.style.animationDelay = Math.random() * 8 + 's';
      
      // Adjust particle speed based on scroll speed
      const baseDuration = Math.random() * 8 + 8;
      const speedMultiplier = Math.min(2, 1 + (scrollSpeed / 100));
      particle.style.animationDuration = (baseDuration / speedMultiplier) + 's';
      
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

    // Create star field
    function createStarField() {
      for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        
        if (Math.random() > 0.8) {
          star.classList.add('biometric-pulse');
        }
        
        particlesContainer.appendChild(star);
      }
    }
    
    // Create scan line effect
    function createScanLine() {
      const scanLine = document.createElement('div');
      scanLine.className = 'scan-line';
      particlesContainer.appendChild(scanLine);
      
      setTimeout(() => {
        if (scanLine.parentNode) {
          scanLine.parentNode.removeChild(scanLine);
        }
      }, 4000);
    }

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll);
    
    createStarField();
    const scanInterval = setInterval(createScanLine, 6000);
    
    return () => {
      clearInterval(particleInterval);
      clearInterval(scanInterval);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimer);
    };
  }, [lastScrollY, scrollSpeed]);

  return (
    <>
      <div id="particles-container" className="fixed inset-0 pointer-events-none z-0"></div>
      <div className={`biometric-overlay ${scrollSpeed > 10 ? 'active' : ''}`}></div>
    </>
  );
}
