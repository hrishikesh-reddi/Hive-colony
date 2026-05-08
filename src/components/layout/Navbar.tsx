import React from 'react';
import { NavLink } from 'react-router-dom';
import { Search, Hexagon } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { Avatar } from '../ui/Avatar';

export function Navbar() {
  const { user } = useAppContext();

  return (
    <header className="sticky top-0 z-50 w-full glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-tr from-amber-500 to-orange-600 p-1.5 rounded-xl group-hover:rotate-12 transition-transform duration-300">
            <Hexagon className="w-6 h-6 text-[#0a0a0a] fill-[#0a0a0a]/20" strokeWidth={2} />
          </div>
          <span className="text-xl font-bold tracking-tight hidden sm:block text-white uppercase">HIVE</span>
        </NavLink>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl mx-auto">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-500 group-focus-within:text-amber-500 transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 transition-all"
              placeholder="Search the colony..."
            />
          </div>
        </div>

        {/* Right Nav */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <Avatar src={user.avatar} size="sm" className="hidden sm:block cursor-pointer hover:ring-2 hover:ring-amber-500 transition-all" />
            </div>
          ) : (
            <NavLink to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Log in
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
}
