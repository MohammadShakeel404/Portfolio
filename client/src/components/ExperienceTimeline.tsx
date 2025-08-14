const experienceItems = [
  {
    id: "taphubs",
    title: "PROJECT_MANAGER",
    company: "Taphubs",
    period: "Feb 2024 - Jan 2025",
    description: "Led end-to-end development of Taphubs application. Achieved 25% productivity increase through Agile implementation and 20% cost savings while maintaining 98% client satisfaction.",
    metric: "+25% EFFICIENCY",
    metricValue: "98%",
    color: "holo-blue",
    side: "left"
  },
  {
    id: "knowhere-lead",
    title: "TEAM_LEAD", 
    company: "Knowhere Corp",
    period: "Aug 2022 - Feb 2024",
    description: "Led cross-functional development teams. Drove 30% increase in user engagement and reduced deployment time by 40% through CI/CD pipeline implementation.",
    metric: "+30% ENGAGEMENT",
    metricValue: "40%",
    color: "electric-green",
    side: "right"
  },
  {
    id: "knowhere-dev",
    title: "FULL_STACK_DEV",
    company: "Knowhere Corp", 
    period: "Jul 2021 - Aug 2022",
    description: "Mastered React, Vue.js, Node.js, and Python. Integrated AI-powered chatbots and achieved 25% operational efficiency increase through API integrations.",
    metric: "AI INTEGRATION",
    metricValue: "25%",
    color: "neon-pink", 
    side: "left"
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
                      <h3 className={`font-space text-xl font-bold text-${item.color}`}>
                        {item.title}
                      </h3>
                      <div className="text-gray-400 mb-2">
                        {item.company} | {item.period}
                      </div>
                      <p className="text-sm">{item.description}</p>
                      <div className="mt-4 flex justify-end">
                        <span className={`bg-${item.color} bg-opacity-20 text-${item.color} px-3 py-1 rounded-full text-xs`}>
                          {item.metric}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="w-2/12 flex justify-center order-2">
                  <div className={`w-6 h-6 bg-${item.color} rounded-full border-4 border-black animate-glow`}></div>
                </div>
                
                <div className={`w-5/12 ${item.side === 'right' ? 'pl-8' : ''} ${item.side === 'left' ? 'order-3' : ''}`}>
                  {item.side === 'right' && (
                    <div className={`glass-morphism p-6 rounded-xl hover:bg-${item.color} hover:bg-opacity-10 transition-all duration-300`}>
                      <h3 className={`font-space text-xl font-bold text-${item.color}`}>
                        {item.title}
                      </h3>
                      <div className="text-gray-400 mb-2">
                        {item.company} | {item.period}
                      </div>
                      <p className="text-sm">{item.description}</p>
                      <div className="mt-4">
                        <span className={`bg-${item.color} bg-opacity-20 text-${item.color} px-3 py-1 rounded-full text-xs`}>
                          {item.metric}
                        </span>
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
