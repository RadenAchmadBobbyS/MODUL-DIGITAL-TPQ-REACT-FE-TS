import React from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';
import { Outlet } from 'react-router-dom';
import { ChatWindow } from '../agent/ChatWindow';

export const PageWrapper: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />
      
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar />
        
        <main className="flex-1 lg:ml-64 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-5xl mx-auto pb-32"> {/* pb-32 for chat agent space and mobile nav */}
            <Outlet />
          </div>
        </main>

        <MobileNav />
      </div>
      
      {/* Agent Chat Window */}
      <ChatWindow />
    </div>
  );
};
