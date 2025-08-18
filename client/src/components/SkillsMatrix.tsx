import { useState } from "react";

const skillCategories = [
  {
    id: "project-mgmt",
    name: "PROJECT MANAGEMENT",
    icon: "fas fa-project-diagram",
    color: "holo-blue",
    skills: [
      "Project Scope Management",
      "Task Breakdown & Planning",
      "Milestone Tracking",
      "Resource Allocation",
      "Requirements Gathering",
      "Stakeholder Communication"
    ]
  },
  {
    id: "agile-methodologies",
    name: "AGILE & SCRUM",
    icon: "fas fa-sync",
    color: "orange-400",
    skills: [
      "Scrum Framework",
      "Sprint Planning",
      "Daily Stand-ups",
      "Retrospectives",
      "Backlog Grooming",
      "Agile Methodologies"
    ]
  },
  {
    id: "analysis-docs",
    name: "ANALYSIS & DOCUMENTATION",
    icon: "fas fa-file-alt",
    color: "teal-400",
    skills: [
      "Process Mapping",
      "Current State Analysis",
      "Root Cause Analysis",
      "Fit-Gap Analysis",
      "Functional Specification Documentation"
    ]
  },
  {
    id: "soft-skills",
    name: "SOFT SKILLS",
    icon: "fas fa-users",
    color: "green-400",
    skills: [
      "Problem-Solving",
      "Team Collaboration",
      "Communication",
      "Time Management",
      "Adaptability",
      "Documentation",
      "Project Tracking",
      "Concept Generation",
      "Team Building",
      "Stakeholder Management",
      "Cross-Functional Collaboration"
    ]
  },
  {
    id: "ai-tools",
    name: "AI TOOLS & TECHNOLOGIES",
    icon: "fas fa-robot",
    color: "purple-400",
    skills: [
      "AI Model Integration (Ollama, Hugging Face, Replit, Omnidim)",
      "AI APIs (OpenAI, Gemini, Hugging Face)",
      "Workflow Automation (n8n, Multi-API Integration)",
      "AI Project Development",
      "Local AI Deployment",
      "AI-Powered Applications",
      "LLM Fine-tuning",
      "Vector Databases"
    ]
  },
  {
    id: "fullstack",
    name: "FULL STACK DEVELOPMENT",
    icon: "fas fa-layer-group",
    color: "indigo-500",
    skills: [
      "React.js & Next.js",
      "TypeScript",
      "Node.js & Express",
      "Python & Django",
      "REST & GraphQL APIs",
      "MongoDB & PostgreSQL",
      "Authentication & Security",
      "Responsive Design",
      "State Management (Redux)",
      "API Design & Integration",
      "Web Performance",
      "CSS, Bootstrap & Tailwind"
    ]
  },
  {
    id: "web-dev",
    name: "WEB DEVELOPMENT",
    icon: "fas fa-laptop-code",
    color: "blue-400",
    skills: [
      "Web Development & Design",
      "Back-End Development",
      "Front-End Development",
      "Cross-Browser Testing",
      "Performance Optimization",
      "API Integration",
      "Responsive Design Principles",
      "UX/UI Design",
      "SAP ERP / IT System Improvements"
    ]
  },
  {
    id: "pm-tools",
    name: "PROJECT TOOLS",
    icon: "fas fa-tools",
    color: "blue-400",
    skills: [
      "Jira",
      "Asana",
      "Notion",
      "Trello",
      "Microsoft Project",
      "Confluence"
    ]
  }
];

export default function SkillsMatrix() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="py-20 relative bg-gray-900" data-testid="skills-section">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-space font-bold text-center mb-16">
          SKILLS_<span className="text-holo-blue">MATRIX</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div 
              key={category.id}
              className={`glass-morphism p-6 rounded-xl cursor-pointer transition-all duration-300 hover:transform hover:scale-105 ${
                activeCategory === category.id ? 'ring-2 ring-holo-blue' : ''
              }`}
              onClick={() => setActiveCategory(activeCategory === category.id ? null : category.id)}
              data-testid={`skill-category-${category.id}`}
            >
              <div className="flex items-center mb-4">
                <i className={`${category.icon} text-2xl text-${category.color} mr-3`}></i>
                <h3 className={`font-space text-lg font-bold text-${category.color}`}>
                  {category.name}
                </h3>
              </div>
              
              <ul className="space-y-2">
                {category.skills.map((skill, index) => (
                  <li key={index} className="text-gray-300 text-sm flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-holo-blue mr-2"></span>
                    {skill}
                  </li>
                ))}
              </ul>
              
              {activeCategory === category.id && (
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <p className="text-xs text-gray-400">Click to minimize</p>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="inline-block glass-morphism p-6 rounded-xl max-w-2xl">
            <h3 className="font-space text-xl font-bold text-holo-blue mb-4">
              MY EXPERTISE
            </h3>
            <p className="text-gray-300">
              I bring a diverse skill set across multiple domains, with a strong focus on delivering high-quality solutions. 
              My expertise ranges from project management to cutting-edge technologies, ensuring comprehensive coverage 
              of all aspects of modern software development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
