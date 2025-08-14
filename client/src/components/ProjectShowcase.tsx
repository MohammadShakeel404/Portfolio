const projects = [
  {
    id: "taphubs",
    title: "TAPHUBS_PLATFORM",
    description: "End-to-end application development with cross-functional team coordination. Achieved 98% client satisfaction.",
    metric: "↑ 25% EFFICIENCY", 
    metricValue: "98%",
    technologies: ["React", "Node.js", "Agile"],
    color: "holo-blue",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "ai-chatbot", 
    title: "AI_CHATBOT_SUITE",
    description: "Implemented AI-powered customer support systems with natural language processing capabilities.",
    metric: "AI POWERED",
    metricValue: "40%",
    technologies: ["GPT-4", "NLP", "API"],
    color: "electric-green",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "erp-systems",
    title: "ERP_SYSTEMS", 
    description: "Cloud-based employee management system reducing manual HR processes through automation.",
    metric: "↓ 40% MANUAL",
    metricValue: "500+",
    technologies: ["Cloud", "AWS", "Automation"],
    color: "neon-pink",
    image: "https://pixabay.com/get/g1a329517bca77766346d9299a3f840ca15712392ba7930c773631612e517dec51b4b68f42b923e6f399fdb8186a9a48db08a36d2704a7df06d16ca997637e194_1280.jpg"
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
              className={`glass-morphism p-6 rounded-xl hover:bg-${project.color} hover:bg-opacity-10 transition-all duration-300 group cursor-pointer`}
              data-testid={`project-card-${project.id}`}
            >
              <div className="mb-4">
                <img 
                  src={project.image} 
                  alt={`${project.title} project visualization`}
                  className="w-full h-48 object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
              <h3 className={`font-space text-xl font-bold text-${project.color} mb-2`}>
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                {project.description}
              </p>
              <div className="flex justify-between items-center mb-4">
                <span className={`bg-${project.color} bg-opacity-20 text-${project.color} px-3 py-1 rounded-full text-xs`}>
                  {project.metric}
                </span>
                <div className={`text-2xl font-bold text-${project.color}`}>
                  {project.metricValue}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex}
                    className="text-xs bg-gray-800 px-2 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
