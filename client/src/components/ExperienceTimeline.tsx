const experienceItems = [
  {
    id: "taphubs",
    title: "PROJECT_MANAGER",
    company: "Taphubs",
    period: "Feb 2024 - Jan 2025",
    description: "End-to-end application development management with cross-functional team coordination using Agile methodologies.",
    achievements: ["25% productivity increase", "20% cost savings", "98% client satisfaction"],
    icon: "fas fa-project-diagram",
    color: "holo-blue",
    side: "left"
  },
  {
    id: "knowhere-lead",
    title: "TEAM_LEAD", 
    company: "Knowhere Corp",
    period: "Aug 2022 - Feb 2024",
    description: "Cross-functional team leadership with focus on scalable web applications and CI/CD implementation.",
    achievements: ["30% user engagement increase", "40% deployment time reduction", "Team mentoring"],
    icon: "fas fa-users",
    color: "electric-green",
    side: "right"
  },
  {
    id: "knowhere-dev",
    title: "FULL_STACK_DEV",
    company: "Knowhere Corp", 
    period: "Jul 2021 - Aug 2022",
    description: "Full-stack development using React, Vue.js, Node.js, Python with AI chatbot integration.",
    achievements: ["AI chatbot implementation", "25% efficiency increase", "API integrations"],
    icon: "fas fa-code",
    color: "neon-pink", 
    side: "left"
  },
  {
    id: "sensible",
    title: "WEB_DEVELOPER",
    company: "Sensible Computers",
    period: "Jun 2019 - Jun 2021",
    description: "Dynamic website development and digital marketing content creation with SEO optimization.",
    achievements: ["10+ dynamic websites", "40% traffic increase", "500+ content pieces"],
    icon: "fas fa-globe",
    color: "yellow-400",
    side: "right"
  }
];

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="py-20 relative" data-testid="experience-section">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-space font-bold text-center mb-16">
          CAREER_<span className="text-holo-blue">TIMELINE</span>
        </h2>
        
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-holo-blue to-electric-green h-full holographic-timeline"></div>
          
          <div className="space-y-16">
            {experienceItems.map((item, index) => (
              <div 
                key={item.id}
                className="flex items-center justify-between"
                data-testid={`timeline-item-${item.id}`}
              >
                <div className={`w-5/12 ${item.side === 'left' ? 'text-right pr-8' : ''} ${item.side === 'right' ? 'order-3' : ''}`}>
                  {item.side === 'left' && (
                    <div className={`glass-morphism p-6 rounded-xl hover:bg-${item.color} hover:bg-opacity-10 transition-all duration-300`}>
                      <div className="flex items-center justify-end mb-3">
                        <i className={`${item.icon} text-2xl text-${item.color} mr-3`}></i>
                        <div>
                          <h3 className={`font-space text-lg font-bold text-${item.color}`}>
                            {item.title}
                          </h3>
                          <div className="text-gray-400 text-sm">
                            {item.company} | {item.period}
                          </div>
                        </div>
                      </div>
                      <p className="text-sm mb-3">{item.description}</p>
                      <div className="space-y-1">
                        {item.achievements.map((achievement, idx) => (
                          <div key={idx} className={`text-xs text-${item.color} opacity-80`}>
                            • {achievement}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="w-2/12 flex justify-center order-2">
                  <div className={`w-8 h-8 bg-${item.color} rounded-full border-4 border-black animate-glow flex items-center justify-center`}>
                    <i className={`${item.icon} text-xs text-black`}></i>
                  </div>
                </div>
                
                <div className={`w-5/12 ${item.side === 'right' ? 'pl-8' : ''} ${item.side === 'left' ? 'order-3' : ''}`}>
                  {item.side === 'right' && (
                    <div className={`glass-morphism p-6 rounded-xl hover:bg-${item.color} hover:bg-opacity-10 transition-all duration-300`}>
                      <div className="flex items-center mb-3">
                        <i className={`${item.icon} text-2xl text-${item.color} mr-3`}></i>
                        <div>
                          <h3 className={`font-space text-lg font-bold text-${item.color}`}>
                            {item.title}
                          </h3>
                          <div className="text-gray-400 text-sm">
                            {item.company} | {item.period}
                          </div>
                        </div>
                      </div>
                      <p className="text-sm mb-3">{item.description}</p>
                      <div className="space-y-1">
                        {item.achievements.map((achievement, idx) => (
                          <div key={idx} className={`text-xs text-${item.color} opacity-80`}>
                            • {achievement}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
