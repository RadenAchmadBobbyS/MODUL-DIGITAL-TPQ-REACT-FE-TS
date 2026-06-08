import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bot } from 'lucide-react';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { useAgentStore } from '../../store/agentStore';
import { useAuth } from '../../hooks/useAuth';
import { sendMessageToZaki } from '../../services/agent/agentClient';

export const ChatWindow: React.FC = () => {
  const { isOpen, toggleChat, messages, addMessage, isLoading, setLoading, currentModule } = useAgentStore();
  const { nickname } = useAuth();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Add welcome message if empty
    if (isOpen && messages.length === 0) {
      addMessage('assistant', `Assalamu'alaikum ${nickname || 'teman'}! 👋 Aku Ustadz Zaki, teman belajar mengajimu! Mau tanya apa hari ini? 📖`);
    }
  }, [isOpen, messages.length, addMessage, nickname]);

  useEffect(() => {
    // Scroll to bottom on new message
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    addMessage('user', text);
    setLoading(true);

    const context = `Nama santri: ${nickname || 'Santri'}, sedang berada di modul: ${currentModule}`;
    
    // Convert store messages to the format expected by the API
    const apiMessages = [...messages, { id: 'temp', role: 'user' as const, content: text, timestamp: new Date() }].map(m => ({
      role: m.role,
      content: m.content
    }));

    const response = await sendMessageToZaki(apiMessages, context);
    
    addMessage('assistant', response);
    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleChat}
            className="fixed bottom-24 lg:bottom-6 right-6 bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full shadow-2xl z-50 flex items-center gap-3 group border-4 border-white"
          >
            <Bot className="w-8 h-8 group-hover:animate-bounce" />
            <span className="font-bold hidden md:block">Tanya Ustadz Zaki</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-24 lg:bottom-6 right-6 w-[90vw] md:w-[400px] h-[600px] max-h-[80vh] bg-white rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden border-4 border-blue-100"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Ustadz Zaki</h3>
                  <p className="text-blue-100 text-xs">Asisten AI TPQ Digital</p>
                </div>
              </div>
              <button 
                onClick={toggleChat}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} role={msg.role} content={msg.content} />
              ))}
              
              {isLoading && (
                <div className="flex gap-2 mb-4 animate-in fade-in slide-in-from-bottom-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 border-2 border-blue-200">
                    <Bot className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm border-2 border-slate-100 shadow-sm flex items-center gap-1">
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t-2 border-slate-100">
              <ChatInput onSend={handleSendMessage} disabled={isLoading} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
