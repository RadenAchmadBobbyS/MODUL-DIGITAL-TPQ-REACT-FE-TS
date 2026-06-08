import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, disabled }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !disabled) {
      onSend(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={disabled}
        placeholder="Tanya Ustadz Zaki di sini..."
        className="flex-1 bg-slate-50 border-2 border-slate-200 rounded-2xl px-4 py-3 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all disabled:opacity-50"
      />
      <motion.button
        whileHover={text.trim() && !disabled ? { scale: 1.05 } : {}}
        whileTap={text.trim() && !disabled ? { scale: 0.95 } : {}}
        type="submit"
        disabled={!text.trim() || disabled}
        className="bg-blue-500 text-white w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 disabled:opacity-50 disabled:bg-slate-300 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors shadow-sm"
      >
        <Send className="w-5 h-5 ml-1" />
      </motion.button>
    </form>
  );
};
