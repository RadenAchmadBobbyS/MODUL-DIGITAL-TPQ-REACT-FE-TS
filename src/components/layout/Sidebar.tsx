import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Book, Star, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export const Sidebar: React.FC = () => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/', label: 'Beranda', icon: <Home className="w-6 h-6" />, color: 'text-blue-500' },
    { path: '/hijaiyah', label: 'Hijaiyah', icon: <BookOpen className="w-6 h-6" />, color: 'text-emerald-500' },
    { path: '/iqra', label: 'Iqra', icon: <Book className="w-6 h-6" />, color: 'text-amber-500' },
    { path: '/tajwid', label: 'Tajwid', icon: <Star className="w-6 h-6" />, color: 'text-purple-500' },
    { path: '/doa', label: 'Doa', icon: <Heart className="w-6 h-6" />, color: 'text-rose-500' },
  ];

  return (
    <div className="hidden lg:block fixed inset-y-0 left-0 z-20 pt-16">
      <div className="w-64 h-full bg-white shadow-xl border-r-2 border-slate-100 flex flex-col">
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link key={item.path} to={item.path}>
                <motion.div
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center px-4 py-3 rounded-2xl mb-2 font-bold transition-colors ${
                    isActive 
                      ? 'bg-blue-50 text-blue-700 border-2 border-blue-200' 
                      : 'text-slate-600 hover:bg-slate-50 border-2 border-transparent hover:border-slate-100'
                  }`}
                >
                  <div className={`mr-4 ${isActive ? 'text-blue-600' : item.color}`}>
                    {item.icon}
                  </div>
                  {item.label}
                </motion.div>
              </Link>
            );
          })}
        </div>
        
        <div className="p-4 m-4 bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-2 -mr-2 text-6xl opacity-20">✨</div>
          <h3 className="font-bold mb-1">Semangat Belajar!</h3>
          <p className="text-sm text-blue-100">Ustadz Zaki siap menemani kamu.</p>
        </div>
      </div>
    </div>
  );
};
