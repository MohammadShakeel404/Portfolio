import { useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SkillsMatrix from "@/components/SkillsMatrix";
import ProjectShowcase from "@/components/ProjectShowcase";
import TerminalSimulation from "@/components/TerminalSimulation";
import ContactSection from "@/components/ContactSection";
import Certifications from "@/components/Certifications";
import FloatingSocialButtons from "@/components/FloatingSocialButtons";
import ParticleBackground from "@/components/ParticleBackground";
import Navigation from "@/components/Navigation";
import AIChatbot from "@/components/AIChatbot";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  useEffect(() => {
    // Set page title
    document.title = "Mohammad Shakeel | Project Architect × AI Strategist";
    
    // Add meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Project Manager and AI Strategist with 6+ years experience in full-stack development, team leadership, and digital transformation. Expert in Agile methodologies, AI integration, and innovative solution delivery.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Project Manager and AI Strategist with 6+ years experience in full-stack development, team leadership, and digital transformation. Expert in Agile methodologies, AI integration, and innovative solution delivery.';
      document.head.appendChild(meta);
    }

    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-inter overflow-x-hidden">
      <ScrollProgress />
      <ParticleBackground />
      <Navigation />
      <FloatingSocialButtons />
      
      <main>
        <HeroSection />
        <SkillsMatrix />
        <Certifications />
        <section id="experience">
          <ExperienceTimeline />
        </section>
        <ProjectShowcase />
        <TerminalSimulation />
        <ContactSection />
      </main>
      
      <AIChatbot />
      
      <footer className="py-12 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="font-space text-lg font-bold text-holo-blue mb-4">MOHAMMAD_SHAKEEL.EXE</div>
            <div className="text-gray-400 text-sm mb-6">
              © 2025 Mohammad Shakeel. Engineered with AI-driven precision.
            </div>
            <div className="flex justify-center space-x-6">
              <a 
                href="https://linkedin.com/in/mohammad-shakeel" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-holo-blue transition-colors"
                data-testid="footer-linkedin"
              >
                <i className="fab fa-linkedin-in text-xl"></i>
              </a>
              <a 
                href="https://github.com/MohammadShakeel404" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-electric-green transition-colors"
                data-testid="footer-github"
              >
                <i className="fab fa-github text-xl"></i>
              </a>
              <a 
                href="mailto:shakeel.mohammad.work@gmail.com" 
                className="text-gray-400 hover:text-neon-pink transition-colors"
                data-testid="footer-email"
              >
                <i className="fas fa-envelope text-xl"></i>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
