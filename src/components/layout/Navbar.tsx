import React from 'react';
import { Bell, User, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const Navbar: React.FC = () => {
  const { nickname, role, logout } = useAuth();

  return (
    <nav className="h-16 bg-white/80 backdrop-blur-md border-b-2 border-slate-100 flex items-center justify-between px-4 sticky top-0 z-20">
      <div className="flex items-center">
        <div className="font-bold text-xl text-blue-600 flex items-center md:ml-0 ml-2">
          <span className="text-2xl mr-2">🌟</span> TPQ Digital
        </div>
      </div>
      
      <div className="flex items-center space-x-3">
        <button className="p-2 rounded-full bg-amber-100 text-amber-600 hover:bg-amber-200 transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        <div className="flex items-center space-x-2 bg-blue-50 px-3 py-1.5 rounded-full border-2 border-blue-100">
          <div className="w-8 h-8 rounded-full bg-blue-300 flex items-center justify-center text-white font-bold">
            <User className="w-5 h-5" />
          </div>
          <span className="font-bold text-sm hidden sm:block text-blue-800 mr-2">
            {nickname || (role === 'guru' ? 'Guru' : 'Santri')}
          </span>
          <button onClick={logout} className="text-slate-400 hover:text-rose-500 transition-colors p-1" title="Keluar">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
};
