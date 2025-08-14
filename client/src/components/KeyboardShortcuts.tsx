import { useState, useEffect } from 'react';

export default function KeyboardShortcuts() {
  const [isVisible, setIsVisible] = useState(false);

  const shortcuts = [
    { key: 'H', description: 'Go to Home section' },
    { key: 'S', description: 'Go to Skills section' },
    { key: 'E', description: 'Go to Experience section' },
    { key: 'P', description: 'Go to Projects section' },
    { key: 'T', description: 'Go to Terminal section' },
    { key: 'C', description: 'Go to Contact section' },
    { key: '?', description: 'Toggle this shortcuts menu' },
    { key: 'ESC', description: 'Close overlays/modals' },
    { key: 'SPACE', description: 'Pause/Resume animations' }
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts if typing in input/textarea
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case '?':
          e.preventDefault();
          setIsVisible(!isVisible);
          break;
        case 'escape':
          setIsVisible(false);
          break;
        case 'h':
          e.preventDefault();
          document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
          break;
        case 's':
          e.preventDefault();
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
          break;
        case 'e':
          e.preventDefault();
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          break;
        case 'p':
          e.preventDefault();
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          break;
        case 't':
          e.preventDefault();
          document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth' });
          break;
        case 'c':
          e.preventDefault();
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          break;
        case ' ':
          e.preventDefault();
          // Toggle animations
          document.body.classList.toggle('animations-paused');
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isVisible]);

  if (!isVisible) {
    return (
      <div className="fixed bottom-4 left-4 z-40">
        <button
          onClick={() => setIsVisible(true)}
          className="glass-morphism p-3 rounded-lg text-gray-400 hover:text-holo-blue transition-colors"
          data-testid="keyboard-shortcuts-toggle"
        >
          <i className="fas fa-keyboard text-lg"></i>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50" data-testid="keyboard-shortcuts-overlay">
      <div className="glass-morphism p-8 rounded-xl max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-space font-bold text-holo-blue">KEYBOARD_SHORTCUTS</h3>
          <button
            onClick={() => setIsVisible(false)}
            className="text-gray-400 hover:text-white transition-colors"
            data-testid="close-shortcuts"
          >
            <i className="fas fa-times text-lg"></i>
          </button>
        </div>
        
        <div className="space-y-3">
          {shortcuts.map((shortcut, index) => (
            <div key={index} className="flex justify-between items-center">
              <span className="text-sm text-gray-300">{shortcut.description}</span>
              <kbd className="bg-gray-800 px-2 py-1 rounded text-xs text-holo-blue font-mono">
                {shortcut.key}
              </kbd>
            </div>
          ))}
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-800">
          <p className="text-xs text-gray-500 text-center">
            Press <kbd className="bg-gray-800 px-1 rounded">?</kbd> to toggle this menu
          </p>
        </div>
      </div>
    </div>
  );
}