import { useState, useEffect } from "react";

interface NavItem {
  href: string;
  label: string;
  icon: string;
}

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");
  const [scrolled, setScrolled] = useState(false);

  const navItems: NavItem[] = [
    { href: "#hero", label: "Home", icon: "fa-home" },
    { href: "#skills", label: "Skills", icon: "fa-code" },
    { href: "#certifications", label: "Certifications", icon: "fa-certificate" },
    { href: "#projects", label: "Projects", icon: "fa-laptop-code" },
    { href: "#experience", label: "Experience", icon: "fa-briefcase" },
    { href: "#contact", label: "Contact", icon: "fa-envelope" }
  ];

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      // Update scrolled state for header styling
      setScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = document.querySelectorAll('section[id]') as NodeListOf<HTMLElement>;
      let current = '';
      
      sections.forEach((section: HTMLElement) => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
          current = `#${section.id}`;
        }
      });
      
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  // Scroll to top handler
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          scrolled ? 'bg-black/90 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-4'
        }`} 
        data-testid="navigation"
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <button 
            onClick={scrollToTop}
            className="flex items-center space-x-2 group"
            aria-label="Scroll to top"
          >
            <div className="w-10 h-10 rounded-full bg-holo-blue/10 flex items-center justify-center group-hover:bg-holo-blue/20 transition-colors">
              <span className="font-space text-xl font-bold text-holo-blue">MS</span>
            </div>
            {scrolled && (
              <span className="text-white font-medium hidden sm:inline-block">
                Mohammad Shakeel
              </span>
            )}
          </button>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 bg-black/40 backdrop-blur-sm rounded-full p-1 border border-white/10">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeSection === item.href 
                    ? 'bg-holo-blue/20 text-holo-blue' 
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                <i className={`fas ${item.icon} mr-2`}></i>
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="mobile-menu-toggle"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-white`}></i>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-lg mt-2 mx-4 rounded-xl p-4 border border-white/10 shadow-2xl">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`px-4 py-3 rounded-lg text-left transition-colors ${
                    activeSection === item.href
                      ? 'bg-holo-blue/20 text-holo-blue'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                  data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                >
                  <i className={`fas ${item.icon} w-6 inline-block`}></i>
                  <span className="ml-3">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Back to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed right-6 bottom-6 z-30 w-12 h-12 rounded-full bg-holo-blue/90 hover:bg-holo-blue text-white flex items-center justify-center shadow-lg transform transition-all duration-300 ${
          scrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Back to top"
      >
        <i className="fas fa-arrow-up"></i>
      </button>
    </>
  );
}
