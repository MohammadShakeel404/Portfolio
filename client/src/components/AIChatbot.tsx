import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface ChatMessage {
  id: string;
  content: string;
  isAi: boolean;
  timestamp: Date;
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      content: "Hello! I'm Mohammad's AI assistant. Ask me about his projects, skills, or experience!",
      isAi: true,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");

  const queryClient = useQueryClient();

  const sendMessageMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to send message');
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      const aiMessage: ChatMessage = {
        id: Date.now().toString(),
        content: data.response,
        isAi: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    },
    onError: (error) => {
      console.error('Chat error:', error);
      const errorMessage: ChatMessage = {
        id: Date.now().toString(),
        content: "I apologize, but I'm having trouble responding right now. Please try again later or contact Mohammad directly.",
        isAi: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  });

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: inputValue,
      isAi: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    sendMessageMutation.mutate(inputValue);
    setInputValue("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div id="ai-chatbot" className="fixed bottom-6 left-6 z-50" data-testid="ai-chatbot">
      <div 
        className="ai-chat-bubble rounded-full p-4 cursor-pointer hover:bg-holo-blue hover:bg-opacity-20 transition-all duration-300"
        onClick={() => setIsOpen(!isOpen)}
        data-testid="chatbot-toggle"
      >
        <i className="fas fa-robot text-2xl text-holo-blue"></i>
      </div>
      
      {isOpen && (
        <div 
          className="absolute bottom-16 left-0 w-80 h-96 glass-morphism rounded-xl p-4"
          data-testid="chat-window"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-space text-lg font-bold text-holo-blue">AI_ASSISTANT</h3>
            <button 
              className="text-gray-400 hover:text-white"
              onClick={() => setIsOpen(false)}
              data-testid="close-chat"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
          
          <div className="h-64 overflow-y-auto mb-4 space-y-3" data-testid="chat-messages">
            {messages.map((message) => (
              <div 
                key={message.id}
                className={`${message.isAi ? 'ai-chat-bubble' : 'bg-holo-blue bg-opacity-20'} p-3 rounded-lg`}
              >
                <div className="text-sm">{message.content}</div>
                <div className="text-xs text-gray-400 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            ))}
            {sendMessageMutation.isPending && (
              <div className="ai-chat-bubble p-3 rounded-lg">
                <div className="text-sm text-gray-400">Thinking...</div>
              </div>
            )}
          </div>
          
          <div className="flex space-x-2">
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about my experience..."
              className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-holo-blue"
              disabled={sendMessageMutation.isPending}
              data-testid="chat-input"
            />
            <button 
              onClick={handleSendMessage}
              disabled={sendMessageMutation.isPending || inputValue.trim() === ''}
              className="bg-holo-blue px-4 py-2 rounded-lg hover:bg-holo-blue-dark transition-colors disabled:opacity-50"
              data-testid="send-message"
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
