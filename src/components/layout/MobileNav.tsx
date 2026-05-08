import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, Bell, Mail, User, Mic } from 'lucide-react';

export function MobileNav() {
  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Compass, label: 'Explore', path: '/explore' },
    { icon: Mic, label: 'Spaces', path: '/spaces' },
    { icon: Bell, label: 'Alerts', path: '/notifications' },
    { icon: Mail, label: 'Chat', path: '/messages' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-zinc-800/50 lg:hidden pb-safe">
      <div className="flex items-center justify-around h-16 px-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full h-full gap-1 transition-all duration-200 ${
                isActive 
                  ? 'text-amber-500' 
                  : 'text-zinc-500 hover:text-zinc-300'
              }`
            }
          >
            <item.icon className="w-5 h-5 stroke-[1.5]" />
            <span className="text-[10px] font-medium leading-none">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
