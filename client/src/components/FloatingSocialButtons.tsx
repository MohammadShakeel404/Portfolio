export default function FloatingSocialButtons() {
  const handleScheduleCall = () => {
    window.open('https://calendly.com/mohammad-shakeel', '_blank');
  };

  const handleLinkedIn = () => {
    window.open('https://linkedin.com/in/mohammad-shakeel', '_blank');
  };

  const handleGitHub = () => {
    window.open('https://github.com/mohammad-shakeel', '_blank');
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
    <div className="floating-social">
      <div className="flex flex-col gap-4">
        <button 
          onClick={handleScheduleCall}
          className="glass-morphism p-4 rounded-full hover:bg-holo-blue hover:bg-opacity-20 transition-all duration-300 neon-glow group animate-float"
          title="Schedule Call"
          data-testid="floating-schedule-call"
          style={{ animationDelay: '0s' }}
        >
          <i className="fas fa-calendar-alt text-xl text-holo-blue group-hover:text-white transition-colors"></i>
        </button>
        
        <button 
          onClick={handleLinkedIn}
          className="glass-morphism p-4 rounded-full hover:bg-blue-600 hover:bg-opacity-20 transition-all duration-300 neon-glow group animate-float"
          title="LinkedIn Profile"
          data-testid="floating-linkedin"
          style={{ animationDelay: '1s' }}
        >
          <i className="fab fa-linkedin-in text-xl text-blue-400 group-hover:text-white transition-colors"></i>
        </button>
        
        <button 
          onClick={handleGitHub}
          className="glass-morphism p-4 rounded-full hover:bg-gray-600 hover:bg-opacity-20 transition-all duration-300 neon-glow group animate-float"
          title="GitHub Profile"
          data-testid="floating-github"
          style={{ animationDelay: '2s' }}
        >
          <i className="fab fa-github text-xl text-gray-400 group-hover:text-white transition-colors"></i>
        </button>
        
        <button 
          onClick={handleDownloadCV}
          className="glass-morphism p-4 rounded-full hover:bg-electric-green hover:bg-opacity-20 transition-all duration-300 neon-glow group animate-float"
          title="Download CV"
          data-testid="floating-download-cv"
          style={{ animationDelay: '3s' }}
        >
          <i className="fas fa-download text-xl text-electric-green group-hover:text-white transition-colors"></i>
        </button>
      </div>
    </div>
  );
}
