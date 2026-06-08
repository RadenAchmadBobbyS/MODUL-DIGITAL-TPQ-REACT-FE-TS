import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Book, Star, Heart, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const MobileNav: React.FC = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(true);

  const menuItems = [
    { path: '/', label: 'Beranda', icon: <Home className="w-5 h-5" />, color: 'text-blue-500', activeColor: 'bg-blue-100' },
    { path: '/hijaiyah', label: 'Hijaiyah', icon: <BookOpen className="w-5 h-5" />, color: 'text-emerald-500', activeColor: 'bg-emerald-100' },
    { path: '/iqra', label: 'Iqra', icon: <Book className="w-5 h-5" />, color: 'text-amber-500', activeColor: 'bg-amber-100' },
    { path: '/tajwid', label: 'Tajwid', icon: <Star className="w-5 h-5" />, color: 'text-purple-500', activeColor: 'bg-purple-100' },
    { path: '/doa', label: 'Doa', icon: <Heart className="w-5 h-5" />, color: 'text-rose-500', activeColor: 'bg-rose-100' },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 pointer-events-none flex flex-col items-end px-4 pb-4">
      {/* Toggle Button */}
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="pointer-events-auto bg-white p-2 rounded-full shadow-lg border-2 border-slate-100 text-slate-500 hover:bg-slate-50 hover:text-blue-600 mb-2 transition-colors"
        title={isVisible ? "Sembunyikan Menu" : "Tampilkan Menu"}
      >
        {isVisible ? <ChevronDown className="w-6 h-6" /> : <ChevronUp className="w-6 h-6" />}
      </button>

      {/* Nav Bar */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="w-full pointer-events-auto bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border-2 border-slate-100 p-2 flex justify-between items-center"
          >
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
              return (
                <Link key={item.path} to={item.path} className="flex-1">
                  <div className={`flex flex-col items-center justify-center p-2 rounded-2xl transition-all ${
                    isActive ? item.activeColor : 'hover:bg-slate-50'
                  }`}>
                    <div className={`${isActive ? item.color : 'text-slate-400'}`}>
                      {item.icon}
                    </div>
                    <span className={`text-[10px] font-bold mt-1 ${isActive ? item.color : 'text-slate-400'}`}>
                      {item.label}
                    </span>
                  </div>
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
