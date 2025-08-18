export default function FloatingSocialButtons() {
  const handleScheduleCall = () => {
    window.open('https://calendly.com/shakeel-mohammad-work/30min', '_blank');
  };

  const handleLinkedIn = () => {
    window.open('https://linkedin.com/in/mohammad-shakeel/', '_blank');
  };

  const handleGitHub = () => {
    window.open('https://github.com/MohammadShakeel404', '_blank');
  };

  const handleDownloadCV = async () => {
    try {
      // Fetch the file as a blob
      const response = await fetch('/attached_assets/Resume-MD-Shakeel_1755202023443.pdf');
      if (!response.ok) throw new Error('Failed to fetch resume');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      // Create a temporary link and trigger download
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Resume-MD-Shakeel.pdf';
      document.body.appendChild(link);
      link.click();
      
      // Clean up
      setTimeout(() => {
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }, 100);
    } catch (error) {
      console.error('Error downloading resume:', error);
      // Fallback to direct download if blob method fails
      window.open('/attached_assets/Resume-MD-Shakeel_1755202023443.pdf', '_blank');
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
