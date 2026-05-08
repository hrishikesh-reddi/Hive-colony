import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Sidebar } from '../components/layout/Sidebar';
import { RightSidebar } from '../components/layout/RightSidebar';
import { MobileNav } from '../components/layout/MobileNav';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

export function RootLayout() {
  const location = useLocation();
  const isWidePage = location.pathname.startsWith('/messages') || location.pathname.startsWith('/h/');

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 relative">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center lg:justify-between gap-6 relative">
        <Sidebar />
        
        {/* Main Area */}
        <div className={`flex-1 w-full ${isWidePage ? 'max-w-4xl xl:max-w-5xl' : 'max-w-2xl'} py-6 pb-24 lg:pb-6 min-h-[calc(100vh-4rem)]`}>
          <Outlet />
        </div>

        {!isWidePage && <RightSidebar />}
      </main>

      {/* Mobile FAB */}
      <motion.button 
        whileTap={{ scale: 0.9 }}
        className="lg:hidden fixed bottom-20 right-4 w-14 h-14 bg-blue-600 hover:bg-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/25 z-40"
      >
        <Plus className="w-6 h-6 text-white" />
      </motion.button>

      <MobileNav />
    </div>
  );
}
