import React from 'react';
import { User, Bot } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ role, content }) => {
  const isUser = role === 'user';

  // Basic markdown parsing for Arabic text and bold
  const renderContent = (text: string) => {
    // A very simple approach to detect Arabic blocks if any
    const arabicRegex = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
    
    return text.split('\n').map((line, i) => {
      if (arabicRegex.test(line)) {
        return <p key={i} className="font-arabic text-2xl text-right my-2 text-blue-700 leading-loose">{line}</p>;
      }
      return <p key={i} className="mb-1">{line}</p>;
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 max-w-[90%] ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
    >
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border-2 ${
        isUser 
          ? 'bg-emerald-100 border-emerald-200 text-emerald-600' 
          : 'bg-blue-100 border-blue-200 text-blue-600'
      }`}>
        {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
      </div>
      
      <div className={`px-4 py-3 rounded-2xl shadow-sm text-[15px] ${
        isUser 
          ? 'bg-emerald-500 text-white rounded-tr-sm' 
          : 'bg-white border-2 border-slate-100 text-slate-700 rounded-tl-sm'
      }`}>
        {renderContent(content)}
      </div>
    </motion.div>
  );
};
