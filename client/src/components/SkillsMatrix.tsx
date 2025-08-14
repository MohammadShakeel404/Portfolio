import { useState } from "react";

const skillCategories = [
  {
    id: "project-mgmt",
    name: "PROJECT_MANAGEMENT",
    color: "holo-blue",
    skills: ["Agile/Scrum", "Risk Management", "Jira/Asana", "Stakeholder Mgmt"],
    progress: 92
  },
  {
    id: "technical",
    name: "TECHNICAL_STACK", 
    color: "electric-green",
    skills: ["React/Vue.js", "Node.js/Python", "MongoDB/MySQL", "AWS/Docker"],
    progress: 88
  },
  {
    id: "ai",
    name: "AI_INTEGRATION",
    color: "neon-pink", 
    skills: ["GPT-4 API", "TensorFlow", "LangChain", "Chatbot Dev"],
    progress: 85
  }
];

const cubeColors = [
  { face: "front", icon: "fas fa-project-diagram", text: "PROJECT MGT", color: "text-holo-blue" },
  { face: "back", icon: "fas fa-robot", text: "AI/ML", color: "text-electric-green" },
  { face: "right", icon: "fas fa-code", text: "FULL STACK", color: "text-neon-pink" },
  { face: "left", icon: "fas fa-lightbulb", text: "INNOVATION", color: "text-yellow-400" },
  { face: "top", icon: "fas fa-users", text: "LEADERSHIP", color: "text-purple-400" },
  { face: "bottom", icon: "fas fa-chart-line", text: "ANALYTICS", color: "text-orange-400" }
];

export default function SkillsMatrix() {
  const [selectedFace, setSelectedFace] = useState<string | null>(null);

  return (
    <section id="skills" className="py-20 relative" data-testid="skills-section">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-space font-bold text-center mb-16">
          SKILLS_<span className="text-holo-blue">MATRIX</span>
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="flex justify-center">
            <div className="cube-3d relative">
              <div 
                className="w-150 h-150 relative animate-cube-rotate cursor-pointer hover:animate-none"
                data-testid="skill-cube"
              >
                {cubeColors.map((cube, index) => (
                  <div 
                    key={cube.face}
                    className={`cube-face ${cube.face} flex items-center justify-center hover:bg-opacity-20 transition-all duration-300`}
                    onClick={() => setSelectedFace(selectedFace === cube.face ? null : cube.face)}
                    data-testid={`cube-face-${cube.face}`}
                  >
                    <div className="text-center">
                      <i className={`${cube.icon} text-3xl ${cube.color} mb-2`}></i>
                      <div className="font-space text-sm">{cube.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            {skillCategories.map((category, index) => (
              <div 
                key={category.id}
                className="glass-morphism p-6 rounded-xl"
                data-testid={`skill-category-${category.id}`}
              >
                <h3 className={`font-space text-xl font-bold text-${category.color} mb-4`}>
                  {category.name}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="text-sm">• {skill}</div>
                  ))}
                </div>
                <div className="mt-4 bg-gray-800 rounded-full h-2">
                  <div 
                    className={`bg-gradient-to-r from-${category.color} to-holo-blue h-2 rounded-full animate-pulse-slow`}
                    style={{ width: `${category.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {selectedFace && (
          <div className="mt-12 text-center">
            <div className="glass-morphism inline-block p-6 rounded-xl">
              <h3 className="font-space text-xl font-bold text-holo-blue mb-4">
                SKILL_DETAILS
              </h3>
              <p className="text-gray-400">
                Click to explore {selectedFace} face skills in detail
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
