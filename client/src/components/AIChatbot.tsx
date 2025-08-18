import { useState, useEffect, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { FiSend, FiX, FiMessageSquare, FiLoader } from "react-icons/fi";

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

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sendMessageMutation.isPending]);

  return (
    <div id="ai-chatbot" className="fixed bottom-6 left-6 z-50" data-testid="ai-chatbot">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute bottom-20 left-0 w-[90vw] sm:w-96 h-[70vh] max-h-[500px] bg-gray-900/80 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-gray-700/30"
            data-testid="chat-window"
            style={{
              maxWidth: 'calc(100vw - 3rem)',
              background: 'rgba(17, 24, 39, 0.8)',
              boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-holo-blue/90 to-cyan-500/90 p-3 sm:p-4 flex justify-between items-center backdrop-blur-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-white"></div>
                <h3 className="font-bold text-white">AI Assistant</h3>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors"
                data-testid="close-chat"
              >
                <FiX size={20} />
              </button>
            </div>
            
            {/* Messages */}
            <div 
              className="flex-1 p-4 space-y-3 overflow-y-auto custom-scrollbar"
              data-testid="chat-messages"
            >
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, x: message.isAi ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.isAi ? 'justify-start' : 'justify-end'}`}
                >
                  <div 
                    className={`max-w-[90%] sm:max-w-[80%] p-3 text-sm sm:text-base rounded-2xl ${
                      message.isAi 
                        ? 'bg-gray-700/50 text-white rounded-tl-none' 
                        : 'bg-gradient-to-r from-holo-blue to-cyan-500 text-white rounded-tr-none'
                    }`}
                  >
                    <div className="text-sm">{message.content}</div>
                    <div className="text-xs opacity-60 mt-1 text-right">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {sendMessageMutation.isPending && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-gray-700/50 text-white p-3 rounded-2xl rounded-tl-none max-w-[80%]">
                    <div className="flex items-center space-x-2">
                      <FiLoader className="animate-spin" />
                      <span>Thinking...</span>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>
            
            {/* Input */}
            <div className="p-3 border-t border-gray-700/30 bg-gray-900/30">
              <div className="flex items-end space-x-2">
                <div className="flex-1 relative min-w-0">
                  <input 
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask about my experience..."
                    className="w-full bg-gray-800/80 border border-gray-700 rounded-xl px-3 sm:px-4 py-2 sm:py-3 pr-10 sm:pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-holo-blue/50 focus:border-transparent text-white placeholder-gray-500"
                    disabled={sendMessageMutation.isPending}
                    data-testid="chat-input"
                  />
                  {inputValue && (
                    <button
                      onClick={() => setInputValue('')}
                      className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white text-sm sm:text-base"
                    >
                      <FiX size={16} />
                    </button>
                  )}
                </div>
                <button 
                  onClick={handleSendMessage}
                  disabled={sendMessageMutation.isPending || inputValue.trim() === ''}
                  className="bg-gradient-to-r from-holo-blue to-cyan-500 p-2 sm:p-3 rounded-xl text-white hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                  data-testid="send-message"
                  aria-label="Send message"
                >
                  <FiSend size={18} className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
              <p className="text-xs text-center text-gray-500 mt-2">
                Ask about my projects, skills, or experience
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`relative w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 ${
          isOpen 
            ? 'bg-gradient-to-br from-red-500 to-pink-600' 
            : 'bg-gradient-to-br from-holo-blue/90 to-cyan-500/90 backdrop-blur-sm'
        }`}
        style={{
          boxShadow: '0 4px 20px -5px rgba(96, 165, 250, 0.4)'
        }}
        data-testid="chatbot-toggle"
      >
        {isOpen ? (
          <FiX className="text-white text-xl" />
        ) : (
          <>
            <FiMessageSquare className="text-white text-xl" />
            <motion.span 
              className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-xs text-white"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative">1</span>
            </motion.span>
          </>
        )}
      </motion.button>
    </div>
  );
}
