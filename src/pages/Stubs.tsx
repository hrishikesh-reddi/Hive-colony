import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_NOTIFICATIONS, MOCK_TRENDING, MOCK_POSTS, MOCK_COMMUNITIES } from '../data/mock';
import { Avatar } from '../components/ui/Avatar';
import { FeedCard } from '../components/FeedCard';
import { Heart, UserPlus, MessageCircle, Search, AtSign, Settings, CheckCheck, MoreHorizontal } from 'lucide-react';
import { formatDistanceToNow, isToday, parseISO } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { Notification } from '../types';

export function Notifications() {
  const [activeTab, setActiveTab] = useState<'all' | 'mentions'>('all');
  const [showSettings, setShowSettings] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const getIcon = (type: string) => {
    switch(type) {
      case 'like': return <Heart className="w-5 h-5 text-amber-500 fill-amber-500" />;
      case 'follow': return <UserPlus className="w-5 h-5 text-blue-500" />;
      case 'comment': return <MessageCircle className="w-5 h-5 text-green-500" />;
      case 'mention': return <AtSign className="w-5 h-5 text-fuchsia-500" />;
      default: return null;
    }
  };

  const getMessage = (type: string, user: string) => {
    switch(type) {
      case 'like': return <p><span className="font-bold text-white">{user}</span> liked your post.</p>;
      case 'follow': return <p><span className="font-bold text-white">{user}</span> followed you.</p>;
      case 'comment': return <p><span className="font-bold text-white">{user}</span> commented on your post.</p>;
      case 'mention': return <p><span className="font-bold text-white">{user}</span> mentioned you in a post.</p>;
      default: return null;
    }
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };


  const filtered = notifications.filter(n => activeTab === 'all' || n.type === 'mention');
  const todayNotifs = filtered.filter(n => isToday(parseISO(n.createdAt)));
  const earlierNotifs = filtered.filter(n => !isToday(parseISO(n.createdAt)));

  const renderSection = (title: string, data: Notification[]) => {
    if (data.length === 0) return null;
    return (
      <div className="mb-6">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2 mb-3 mt-4">{title}</h3>
        <div className="flex flex-col gap-1">
          {data.map((notif) => (
            <div 
              key={notif.id} 
              onClick={() => markAsRead(notif.id)}
              className={`p-4 rounded-xl flex items-start gap-4 transition-colors cursor-pointer group hover:bg-white/5 ${notif.isRead ? 'bg-transparent' : 'bg-amber-500/10'}`}
            >
              <div className="mt-1">
                {getIcon(notif.type)}
              </div>
              <Avatar src={notif.sourceUser.avatar} alt={notif.sourceUser.displayName} size="md" />
              <div className="flex-1">
                <div className="text-[15px] text-slate-200">
                  {getMessage(notif.type, notif.sourceUser.displayName)}
                </div>
                {notif.post && (
                  <p className="text-sm text-slate-400 mt-1.5 line-clamp-2 border-l-2 border-white/10 pl-3">
                    {notif.post.content}
                  </p>
                )}
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-xs text-slate-500">
                    {formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true })}
                  </span>
                  {!notif.isRead && (
                     <span className="w-1.5 h-1.5 rounded-full bg-amber-500 block"></span>
                  )}
                </div>
              </div>
              <button className="opacity-0 group-hover:opacity-100 p-2 hover:bg-white/10 rounded-full transition-all text-slate-400 hover:text-white" onClick={(e) => { e.stopPropagation(); }}>
                 <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (showSettings) {
    return (
      <div className="w-full relative">
        <div className="flex items-center justify-between gap-2 mb-6 px-2">
          <div className="flex items-center gap-2">
            <button onClick={() => setShowSettings(false)} className="p-2 -ml-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors flex items-center justify-center">
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            </button>
            <h2 className="text-xl font-bold text-white">Notification Settings</h2>
          </div>
        </div>
        <div className="flex flex-col gap-6 px-2">
           <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Global</h3>
              {['Mentions', 'Replies', 'Likes & Reactions', 'New Followers'].map(setting => (
                <div key={setting} className="flex items-center justify-between p-4 bg-[#0f0f0f] border border-white/10 rounded-xl">
                  <span className="font-medium text-white">{setting}</span>
                  <div className="w-10 h-6 bg-amber-500 rounded-full relative cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1"></div>
                  </div>
                </div>
              ))}
           </div>
           
           <div className="space-y-4 mt-4">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Community Overrides</h3>
              <div className="flex items-center justify-between p-4 bg-[#0f0f0f] border border-white/10 rounded-xl">
                 <div className="flex items-center gap-3">
                    <img src={MOCK_COMMUNITIES[0].avatar} className="w-8 h-8 rounded-lg" alt={MOCK_COMMUNITIES[0].name} />
                    <span className="font-medium text-white">{MOCK_COMMUNITIES[0].displayName}</span>
                 </div>
                 <select className="bg-transparent border border-white/20 text-sm text-slate-300 rounded p-1">
                   <option>All Activity</option>
                   <option>Mentions Only</option>
                   <option>Nothing</option>
                 </select>
              </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full relative">
      <div className="flex items-center justify-between gap-2 mb-2 px-2">
        <h2 className="text-xl font-bold text-white">Notifications</h2>
        <div className="flex items-center gap-2">
           <button onClick={markAllAsRead} className="p-2 text-slate-400 hover:text-amber-500 hover:bg-amber-500/10 rounded-full transition-colors flex items-center justify-center group relative" aria-label="Mark all as read">
             <CheckCheck className="w-5 h-5" />
           </button>
           <button onClick={() => setShowSettings(true)} className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors flex items-center justify-center">
             <Settings className="w-5 h-5" />
           </button>
        </div>
      </div>

      <div className="flex items-center mb-6 px-2 border-b border-white/10">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex-1 overflow-hidden relative py-4 text-sm font-bold transition-colors ${
            activeTab === 'all' ? 'text-white' : 'text-slate-500 hover:text-white/80'
          }`}
        >
          All
          {activeTab === 'all' && (
            <motion.div layoutId="notifTabIndicator" className="absolute bottom-0 left-0 w-full h-1 bg-amber-500 rounded-t-full" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('mentions')}
          className={`flex-1 overflow-hidden relative py-4 text-sm font-bold transition-colors ${
            activeTab === 'mentions' ? 'text-white' : 'text-slate-500 hover:text-white/80'
          }`}
        >
          Mentions
          {activeTab === 'mentions' && (
            <motion.div layoutId="notifTabIndicator" className="absolute bottom-0 left-0 w-full h-1 bg-amber-500 rounded-t-full" />
          )}
        </button>
      </div>

      <div className="flex flex-col">
        {filtered.length === 0 ? (
          <div className="py-12 text-center">
             <p className="text-slate-500">No notifications found.</p>
          </div>
        ) : (
          <>
            {renderSection('Today', todayNotifs)}
            {renderSection('Earlier', earlierNotifs)}
          </>
        )}
      </div>
    </div>
  );
}

export function Explore() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCommunities = MOCK_COMMUNITIES.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-6 px-2">
        <h2 className="text-xl font-bold text-white">Explore Communities</h2>
      </div>
      
      <div className="relative mb-8 px-2">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-500" />
        </div>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for communities or topics..." 
          className="w-full bg-[#111] border border-white/10 text-white rounded-full py-3.5 pl-12 pr-4 focus:outline-none focus:ring-1 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all placeholder:text-slate-600"
        />
      </div>

      <div className="mb-8">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 px-2">Discover Communities</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredCommunities.map((community) => (
             <Link key={community.id} to={`/h/${community.name.toLowerCase()}`} className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-4 cursor-pointer hover:bg-white/5 transition-colors block">
               <div className="flex items-center gap-4">
                 <img src={community.avatar} alt={community.name} className="w-12 h-12 rounded-xl object-cover bg-black" />
                 <div>
                   <h4 className="text-lg font-bold text-white leading-tight">{community.displayName}</h4>
                   <p className="text-sm text-slate-400">h/{community.name}</p>
                 </div>
               </div>
               <p className="text-sm text-slate-300 mt-3 line-clamp-2">{community.description}</p>
               <p className="text-xs font-bold text-slate-500 mt-4 uppercase tracking-wider">{community.members.toLocaleString()} Members</p>
             </Link>
          ))}
          {filteredCommunities.length === 0 && (
            <p className="text-slate-500 text-center col-span-full py-8">No communities found matching "{searchQuery}"</p>
          )}
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 px-2">Trending Topics</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MOCK_TRENDING.map((topic) => (
             <div key={topic.id} className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-4 cursor-pointer hover:bg-white/5 transition-colors">
               <p className="text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">{topic.category}</p>
               <p className="text-lg font-bold text-white">{topic.topic}</p>
               <p className="text-xs text-slate-500 mt-2">{topic.postCount} posts</p>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Saved() {
  return (
    <div className="w-full max-w-2xl mx-auto py-6">
      <h1 className="text-2xl font-bold mb-6">Saved</h1>
       <div className="glass-card p-8 flex flex-col items-center justify-center text-center">
         <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </div>
        <h2 className="text-xl font-semibold mb-2">No saved posts</h2>
        <p className="text-zinc-400">When you save a post, it will appear here securely.</p>
      </div>
    </div>
  );
}
