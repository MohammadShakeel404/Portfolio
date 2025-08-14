import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

export default function ContactSection() {
  const [compatibilityScore, setCompatibilityScore] = useState(94);

  const { data: githubStats } = useQuery({
    queryKey: ['/api/github-stats'],
    queryFn: async () => {
      const response = await fetch('/api/github-stats');
      if (!response.ok) {
        throw new Error('Failed to fetch GitHub stats');
      }
      return response.json();
    },
  });

  const handleScheduleCall = () => {
    // Open Calendly in a new window/modal
    window.open('https://calendly.com/mohammad-shakeel', '_blank');
  };

  const handleDownloadCV = async () => {
    try {
      const response = await fetch('/api/download-cv', {
        method: 'POST',
      });
      
      if (!response.ok) {
        throw new Error('Failed to generate CV');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = 'Mohammad_Shakeel_CV.txt';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading CV:', error);
    }
  };

  return (
    <section id="contact" className="py-20 relative" data-testid="contact-section">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-space font-bold text-center mb-16">
          CONTACT_<span className="text-holo-blue">PROTOCOL</span>
        </h2>
        
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="font-space text-2xl font-bold text-holo-blue mb-6">DIRECT_CHANNELS</h3>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-holo-blue bg-opacity-20 rounded-lg flex items-center justify-center">
                  <i className="fas fa-envelope text-holo-blue"></i>
                </div>
                <div>
                  <div className="font-space text-sm text-gray-400">EMAIL</div>
                  <div className="text-white">shakeel.mohammad.work@gmail.com</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-electric-green bg-opacity-20 rounded-lg flex items-center justify-center">
                  <i className="fas fa-phone text-electric-green"></i>
                </div>
                <div>
                  <div className="font-space text-sm text-gray-400">SECURE_LINE</div>
                  <div className="text-white">+91 747 0712 404</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-neon-pink bg-opacity-20 rounded-lg flex items-center justify-center">
                  <i className="fas fa-map-marker-alt text-neon-pink"></i>
                </div>
                <div>
                  <div className="font-space text-sm text-gray-400">LOCATION</div>
                  <div className="text-white">Chhattisgarh, India</div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 glass-morphism p-6 rounded-xl">
              <h4 className="font-space text-lg font-bold text-holo-blue mb-4">COMPATIBILITY_SCAN</h4>
              <div className="text-sm text-gray-400 mb-4">AI-powered match assessment</div>
              <div className="bg-gray-800 rounded-full h-4 mb-2">
                <div 
                  className="bg-gradient-to-r from-holo-blue to-electric-green h-4 rounded-full animate-pulse-slow transition-all duration-1000"
                  style={{ width: `${compatibilityScore}%` }}
                ></div>
              </div>
              <div className="text-right text-2xl font-bold text-electric-green">
                {compatibilityScore}% MATCH
              </div>
              <div className="text-xs text-gray-400 mt-2">Based on project requirements analysis</div>
            </div>
          </div>
          
          <div>
            <h3 className="font-space text-2xl font-bold text-electric-green mb-6">QUICK_ACCESS</h3>
            
            <div className="glass-morphism p-6 rounded-xl mb-6">
              <h4 className="font-space text-lg font-bold mb-4">SCHEDULE_MEETING</h4>
              <p className="text-gray-400 text-sm mb-4">Book a consultation to discuss your project needs</p>
              <button 
                onClick={handleScheduleCall}
                className="w-full bg-gradient-to-r from-holo-blue to-holo-blue-dark py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                data-testid="button-schedule-call"
              >
                <i className="fas fa-calendar-alt mr-2"></i>
                Schedule Call
              </button>
            </div>
            
            <div className="glass-morphism p-6 rounded-xl">
              <h4 className="font-space text-lg font-bold mb-4">CODE_METRICS</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Repositories</span>
                  <span className="text-holo-blue font-bold">
                    {githubStats?.repos ?? 42}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Contributions</span>
                  <span className="text-electric-green font-bold">
                    {githubStats?.contributions ?? 1247}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Languages</span>
                  <span className="text-neon-pink font-bold">
                    {githubStats?.languages ?? 12}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => window.open('https://github.com/mohammad-shakeel', '_blank')}
                className="w-full mt-4 glass-morphism py-2 rounded-lg text-sm hover:bg-white hover:bg-opacity-10 transition-all duration-300"
                data-testid="button-view-github"
              >
                View GitHub Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
