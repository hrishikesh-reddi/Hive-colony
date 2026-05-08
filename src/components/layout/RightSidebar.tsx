import React from 'react';
import { MOCK_TRENDING } from '../../data/mock';
import { Avatar } from '../ui/Avatar';

// Mock suggested users (Discord style online friends)
const MOCK_ONLINE = [
  { id: '1', username: 'ananya_designs', displayName: 'Ananya Singh', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=ananya&backgroundColor=fbbf24', status: 'idle' as const },
  { id: '2', username: 'space_aditi', displayName: 'Dr. Aditi Verma', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=aditi&backgroundColor=fbbf24', status: 'online' as const },
  { id: '3', username: 'desi_memes', displayName: 'Desi Central', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=desi&backgroundColor=fbbf24', status: 'dnd' as const },
];

export function RightSidebar() {
  return (
    <aside className="sticky top-20 h-[calc(100vh-5rem)] w-80 hidden xl:flex flex-col gap-6 py-6 pb-20 overflow-y-auto pr-2">
      
      {/* Trending Section */}
      <div className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-5 shadow-lg shadow-black/20">
        <h2 className="text-sm font-bold text-white mb-4 px-1 flex items-center justify-between uppercase tracking-wider">
          What's Buzzing
        </h2>
        <div className="space-y-4">
          {MOCK_TRENDING.map((topic) => (
            <div key={topic.id} className="group cursor-pointer p-2 rounded-xl hover:bg-white/5 transition-colors">
              <p className="text-[10px] font-bold text-slate-500 mb-0.5 uppercase tracking-wider">{topic.category}</p>
              <p className="text-sm font-semibold text-slate-200 group-hover:text-amber-500 transition-colors">{topic.topic}</p>
              <p className="text-[10px] text-slate-500 mt-0.5">{topic.postCount} posts</p>
            </div>
          ))}
        </div>
        <button className="w-full text-center text-xs font-bold text-amber-500 hover:text-amber-400 mt-4 p-2 uppercase tracking-widest transition-colors">
          Show more
        </button>
      </div>

      {/* Online Users Section - Discord Style */}
      <div className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-5 shadow-lg shadow-black/20">
        <h2 className="text-sm font-bold text-white mb-4 px-1 uppercase tracking-wider">Online in Colony</h2>
        <div className="space-y-4">
          {MOCK_ONLINE.map((user) => (
            <div key={user.id} className="flex items-center justify-between group">
              <div className="flex items-center gap-3 overflow-hidden cursor-pointer">
                <Avatar src={user.avatar} alt={user.displayName} size="md" status={user.status} showStatus />
                <div className="truncate">
                  <p className="text-sm font-bold text-slate-200 group-hover:text-amber-500 transition-colors truncate">{user.displayName}</p>
                  <p className="text-[10px] text-slate-500 truncate">
                    {user.status === 'online' ? 'Playing Valorant' : user.status === 'idle' ? 'Away' : 'Do Not Disturb'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full text-center text-xs font-bold text-amber-500 hover:text-amber-400 mt-4 p-2 uppercase tracking-widest transition-colors">
          Show all (42)
        </button>
      </div>

      <div className="px-2 text-[10px] text-slate-600 font-medium uppercase flex flex-wrap gap-x-4 gap-y-2">
        <a href="#" className="hover:text-slate-400 transition-colors">Privacy</a>
        <a href="#" className="hover:text-slate-400 transition-colors">Terms</a>
        <a href="#" className="hover:text-slate-400 transition-colors">Policies</a>
        <span>Hive © 2026</span>
      </div>
    </aside>
  );
}
