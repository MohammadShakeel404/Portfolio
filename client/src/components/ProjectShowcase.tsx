const projects = [
  {
    id: "taphubs",
    title: "TAPHUBS_PLATFORM",
    description: "End-to-end application development with cross-functional team coordination using Agile methodologies.",
    achievements: ["25% productivity increase", "20% cost savings", "98% client satisfaction"],
    technologies: ["React", "Node.js", "Agile", "Jira"],
    color: "holo-blue",
    icon: "fas fa-project-diagram",
    liveDemo: "#",
    github: "#"
  },
  {
    id: "ai-chatbot", 
    title: "AI_CHATBOT_SUITE",
    description: "AI-powered customer support systems with natural language processing and sentiment analysis.",
    achievements: ["GPT-4 integration", "40% response improvement", "Multi-language support"],
    technologies: ["GPT-4", "NLP", "Python", "API"],
    color: "electric-green",
    icon: "fas fa-robot",
    liveDemo: "#",
    github: "#"
  },
  {
    id: "erp-systems",
    title: "ERP_AUTOMATION", 
    description: "Cloud-based employee management system with automated workflows and real-time analytics.",
    achievements: ["40% manual reduction", "Real-time dashboards", "Compliance automation"],
    technologies: ["Cloud", "AWS", "MongoDB", "React"],
    color: "neon-pink",
    icon: "fas fa-cogs",
    liveDemo: "#",
    github: "#"
  },
  {
    id: "seo-marketing",
    title: "SEO_OPTIMIZATION",
    description: "Digital marketing campaigns with SEO optimization and content strategy implementation.",
    achievements: ["40% traffic increase", "500+ content pieces", "Multi-platform campaigns"],
    technologies: ["SEO", "Analytics", "Content Marketing"],
    color: "yellow-400",
    icon: "fas fa-chart-line",
    liveDemo: "#",
    github: "#"
  }
];

export default function ProjectShowcase() {
  return (
    <section id="projects" className="py-20 relative" data-testid="projects-section">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-space font-bold text-center mb-16">
          PROJECT_<span className="text-holo-blue">SHOWCASE</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              className={`glass-morphism p-6 rounded-xl hover:bg-${project.color} hover:bg-opacity-10 transition-all duration-300 group cursor-pointer transform hover:scale-105`}
              data-testid={`project-card-${project.id}`}
            >
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 bg-${project.color} bg-opacity-20 rounded-lg flex items-center justify-center mr-4`}>
                  <i className={`${project.icon} text-2xl text-${project.color}`}></i>
                </div>
                <div>
                  <h3 className={`font-space text-lg font-bold text-${project.color}`}>
                    {project.title}
                  </h3>
                  <div className="text-gray-400 text-xs">PROJECT</div>
                </div>
              </div>
              
              <p className="text-gray-300 text-sm mb-4">
                {project.description}
              </p>
              
              <div className="space-y-2 mb-4">
                {project.achievements.map((achievement, idx) => (
                  <div key={idx} className={`text-xs text-${project.color} opacity-80`}>
                    • {achievement}
                  </div>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex}
                    className={`text-xs bg-${project.color} bg-opacity-20 text-${project.color} px-2 py-1 rounded`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex justify-between items-center pt-4 border-t border-gray-800">
                <button 
                  className={`text-xs text-${project.color} hover:text-white transition-colors flex items-center`}
                  onClick={() => window.open(project.liveDemo, '_blank')}
                >
                  <i className="fas fa-external-link-alt mr-1"></i>
                  DEMO
                </button>
                <button 
                  className={`text-xs text-gray-400 hover:text-${project.color} transition-colors flex items-center`}
                  onClick={() => window.open(project.github, '_blank')}
                >
                  <i className="fab fa-github mr-1"></i>
                  CODE
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
