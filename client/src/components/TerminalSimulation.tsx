import { useState, useEffect } from "react";

const terminalCommands = [
  { 
    command: "system_status --check_performance",
    output: "Initializing Mohammad Shakeel's capabilities..."
  },
  {
    command: "",
    output: "→ Project Management Skills: OPTIMIZED\n→ AI Integration Expertise: ACTIVE\n→ Full-Stack Development: DEPLOYED\n→ Team Leadership: SCALING"
  },
  {
    command: "run career_stats --summary",
    output: "◆ Projects Delivered: 50+\n◆ Team Efficiency Increase: +30%\n◆ Client Satisfaction Rate: 98%\n◆ Cost Savings Achieved: 20%"
  }
];

export default function TerminalSimulation() {
  const [currentLine, setCurrentLine] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentLine((prev) => {
        if (prev < terminalCommands.length - 1) {
          return prev + 1;
        }
        return 0; // Reset to beginning
      });
    }, 4000);

    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => {
      clearInterval(timer);
      clearInterval(cursorTimer);
    };
  }, []);

  return (
    <section id="terminal" className="py-20 relative" data-testid="terminal-section">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="glass-morphism rounded-xl overflow-hidden">
            <div className="bg-gray-900 px-4 py-2 flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div className="text-sm text-gray-400 ml-4">Mohammad_Shakeel_Portfolio.exe</div>
            </div>
            <div className="p-6 font-mono text-sm min-h-80" data-testid="terminal-content">
              {terminalCommands.slice(0, currentLine + 1).map((cmd, index) => (
                <div key={index} className="mb-4">
                  {cmd.command && (
                    <div className="text-electric-green">
                      $ {cmd.command}
                    </div>
                  )}
                  <div className="text-gray-400 mt-2 whitespace-pre-line">
                    {cmd.output.split('\n').map((line, lineIndex) => (
                      <div key={lineIndex} className={
                        line.includes('→') || line.includes('◆') ? 'text-holo-blue' :
                        line.includes('OPTIMIZED') || line.includes('ACTIVE') || line.includes('DEPLOYED') || line.includes('SCALING') ? 'text-electric-green' :
                        line.includes('+') || line.includes('%') ? 'text-electric-green' :
                        'text-gray-400'
                      }>
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div className="mt-6">
                <span className="text-electric-green">$ </span>
                <span className="text-white">hire_mohammad_shakeel --immediate</span>
                {showCursor && <span className="text-electric-green animate-pulse">|</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
