import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, Bell, Bookmark, User, Plus, Mail, Mic, LogOut } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { Avatar } from '../ui/Avatar';
import { CreateCommunityModal } from '../CreateCommunityModal';

export function Sidebar() {
  const { user, communities, logout } = useAppContext();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const navItems = [
    { icon: Home, label: 'Feed', path: '/' },
    { icon: Compass, label: 'Explore', path: '/explore' },
    { icon: Mic, label: 'Spaces', path: '/spaces' },
    { icon: Bell, label: 'Notifications', path: '/notifications' },
    { icon: Mail, label: 'Messages', path: '/messages' },
    { icon: Bookmark, label: 'Saved', path: '/saved' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <aside className="sticky top-20 h-[calc(100vh-5rem)] w-64 hidden lg:flex flex-col justify-between py-6">
      <div className="space-y-6">
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-amber-500/10 text-amber-500 font-medium' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`
              }
            >
              <item.icon className="w-5 h-5 stroke-[2]" />
              <span className="text-sm font-medium tracking-wide">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Communities */}
        <div className="flex flex-col mt-4">
          <div className="flex items-center justify-between px-3 mb-2">
            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Your Colonies</span>
            {user && (
              <button 
                onClick={() => setIsCreateModalOpen(true)}
                className="text-slate-500 hover:text-amber-500 transition-colors tooltip tooltip-right"
                title="Create Colony"
              >
                <Plus className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex flex-col gap-1">
            {communities.map(c => (
              <NavLink 
                key={c.id} 
                to={`/h/${c.name}`}
                className={({ isActive }) => 
                  `flex items-center gap-3 px-3 py-2 rounded-xl transition-all ${
                    isActive ? 'bg-white/10 text-white font-medium' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }`
                }
              >
                <Avatar src={c.avatar} alt={c.name} className="w-5 h-5 rounded" />
                <span className="text-sm font-medium truncate">h/{c.name}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      {user && (
        <div className="p-3 bg-[#080808] border border-white/5 rounded-2xl flex items-center gap-3 cursor-pointer hover:bg-white/5 transition-colors group">
          <Avatar src={user.avatar} alt={user.displayName} size="md" status={user.status} showStatus />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">{user.displayName}</p>
            <p className="text-xs text-slate-500 truncate">@{user.username}</p>
          </div>
          <button 
            onClick={logout} 
            className="p-2 text-slate-500 hover:text-rose-500 hover:bg-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-all"
            title="Log out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      )}
      
      <CreateCommunityModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
      />
    </aside>
  );
}
