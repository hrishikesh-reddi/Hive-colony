import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_POSTS, currentUser } from '../data/mock';
import { useAppContext } from '../context/AppContext';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { FeedCard } from '../components/FeedCard';
import { Skeleton } from '../components/ui/Skeleton';
import { Users, Bell, Mic, Settings, LayoutDashboard, Hash, ArrowUpRight, CheckCheck, ArrowLeft, Plus, Pin, CornerDownRight, Radio, Video, Calendar } from 'lucide-react';
import { NotFound } from './NotFound';
import { CreateRoomModal } from '../components/CreateRoomModal';

export function Community() {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();
  const { communities } = useAppContext();
  
  const community = communities.find(c => c.name.toLowerCase() === name?.toLowerCase());
  
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data when community changes
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [community?.id]);

  if (!community) {
    return <NotFound />;
  }

  const [activeTab, setActiveTab] = useState<'Hot' | 'New' | 'Top' | 'Chat' | 'Rooms' | 'Dashboard'>('Chat');
  const [activeChannel, setActiveChannel] = useState('general');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const communityPosts = MOCK_POSTS.filter(p => p.community?.id === community.id);

  // Is Owner check (mocking random logic for now, let's say true)
  const isOwner = true; 

  const TABS = isOwner ? ['Hot', 'New', 'Top', 'Chat', 'Rooms', 'Dashboard'] : ['Hot', 'New', 'Top', 'Chat', 'Rooms'];

  return (
    <div className="w-full flex flex-col hide-scrollbar">
      {/* Community Banner */}
      <div className="h-32 sm:h-48 w-full shrink-0 relative sm:rounded-b-3xl overflow-hidden bg-gradient-to-r from-indigo-900 to-indigo-800 shadow-xl group">
        {/* Mobile Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="absolute top-4 left-4 z-20 p-2 bg-black/40 hover:bg-black/60 rounded-full text-white backdrop-blur-sm sm:opacity-0 sm:group-hover:opacity-100 transition-opacity focus:outline-none focus:ring-2 focus:ring-amber-500"
          aria-label="Go back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {community.banner && (
          <img src={community.banner} className="w-full h-full object-cover mix-blend-overlay opacity-50" alt="Banner" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent"></div>
        
        {/* Live Stream Indicator Mock */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-rose-500/10 border border-rose-500/20 backdrop-blur-md px-3 py-1.5 rounded-full cursor-pointer hover:bg-rose-500/20 transition-colors">
          <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></div>
          <span className="text-xs font-bold text-rose-500 tracking-wider">LIVE STREAM</span>
          <Avatar src="https://api.dicebear.com/7.x/bottts/svg?seed=alex" size="xs" className="w-4 h-4 ml-1" />
        </div>
      </div>

      {/* Community Header */}
      <div className="px-4 sm:px-6 relative mb-4 shrink-0">
        <div className="flex justify-between items-end -mt-10 sm:-mt-12">
          <div className="flex items-end gap-3 z-10">
            <Avatar src={community.avatar} size="xl" className="w-20 h-20 sm:w-24 sm:h-24 border-4 border-[#050505] rounded-xl" />
            <div className="mb-2">
              <h1 className="text-2xl font-bold text-white leading-none">{community.displayName}</h1>
              <p className="text-slate-500 text-sm font-medium">h/{community.name}</p>
            </div>
          </div>
          <div className="flex gap-2 mb-2 z-10">
             <Button variant="secondary" className="rounded-full w-10 p-0 hidden sm:flex">
                <Bell className="w-4 h-4" />
            </Button>
            {community.isJoined ? (
              <Button variant="secondary" className="rounded-full font-bold px-6 border-slate-700 bg-transparent hover:bg-white/5">Joined</Button>
            ) : (
              <Button className="rounded-full font-bold px-6">Join</Button>
            )}
          </div>
        </div>

        <p className="text-slate-300 text-sm sm:text-[15px] mt-4 leading-relaxed max-w-3xl">
          {community.description}
        </p>

        <div className="flex items-center gap-4 mt-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
            <div className="flex items-center gap-1.5 text-amber-500">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                1.2k Online
            </div>
            <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                {(community.members / 1000).toFixed(1)}k Members
            </div>
        </div>
      </div>

      <div className="flex border-b border-white/10 shrink-0 relative overflow-x-auto hide-scrollbar">
          {TABS.map((tab) => (
             <button 
               key={tab}
               onClick={() => setActiveTab(tab as any)}
               className={`flex-1 min-w-[80px] pb-4 px-2 font-medium flex justify-center items-center gap-2 transition-colors ${
                 activeTab === tab ? 'text-white border-b-2 border-amber-500' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
               }`}
             >
               {tab}
             </button>
          ))}
      </div>

      {/* Feed Area OR Chat Area OR Dashboard Area */}
      <div className="flex-1 flex flex-col min-h-0">
        {activeTab === 'Dashboard' ? (
           <div className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-8">
                 <h2 className="text-xl font-bold flex items-center gap-2"><LayoutDashboard className="w-5 h-5 text-amber-500"/> Community Dashboard</h2>
                 <Button variant="ghost" size="sm" className="text-slate-400 gap-2"><Settings className="w-4 h-4"/> Settings</Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                 <div className="p-5 rounded-2xl bg-[#0f0f0f] border border-white/10 flex flex-col">
                   <span className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Total Members</span>
                   {isLoading ? (
                     <div className="space-y-3 mt-1"><Skeleton className="h-9 w-24" /><Skeleton className="h-4 w-32" /></div>
                   ) : (
                     <>
                       <span className="text-3xl font-bold text-white">{community.members.toLocaleString()}</span>
                       <span className="text-xs text-emerald-500 font-bold mt-2 flex items-center gap-1"><ArrowUpRight className="w-3 h-3"/> +12.4% this week</span>
                     </>
                   )}
                 </div>
                 <div className="p-5 rounded-2xl bg-[#0f0f0f] border border-white/10 flex flex-col">
                   <span className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Active Online</span>
                   {isLoading ? (
                     <div className="space-y-3 mt-1"><Skeleton className="h-9 w-24" /><Skeleton className="h-4 w-32" /></div>
                   ) : (
                     <>
                       <span className="text-3xl font-bold text-white">1,204</span>
                       <span className="text-xs text-amber-500 font-bold mt-2 flex items-center gap-1">Peak: 4,502</span>
                     </>
                   )}
                 </div>
                 <div className="p-5 rounded-2xl bg-[#0f0f0f] border border-white/10 flex flex-col">
                   <span className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Posts Today</span>
                   {isLoading ? (
                     <div className="space-y-3 mt-1"><Skeleton className="h-9 w-24" /><Skeleton className="h-4 w-32" /></div>
                   ) : (
                     <>
                       <span className="text-3xl font-bold text-white">342</span>
                       <span className="text-xs text-rose-500 font-bold mt-2 flex items-center gap-1">Needs Moderation: 12</span>
                     </>
                   )}
                 </div>
              </div>
              <div className="p-5 rounded-2xl bg-[#0f0f0f] border border-white/10 h-64 flex flex-col relative overflow-hidden">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Growth Chart (Simulated)</span>
                {isLoading ? (
                  <div className="flex-1 flex items-end gap-2 mt-4 px-2">
                    {[Array.from({ length: 14 })].map((_, idx) => (
                      <Skeleton key={idx} className="flex-1 rounded-t-md" style={{ height: `${Math.max(20, Math.random() * 80)}%` }} />
                    ))}
                  </div>
                ) : (
                  <div className="flex-1 flex items-end gap-2 mt-4 px-2">
                    {[20, 30, 25, 45, 60, 50, 80, 75, 90, 85, 100, 95, 110, 120].map((h, i) => (
                      <div key={i} className="flex-1 bg-amber-500/20 hover:bg-amber-500/40 transition-colors rounded-t-md relative group cursor-pointer" style={{ height: `${h}%` }}>
                         <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black py-1 px-2 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap">
                           Day {i + 1}: +{Math.round(h * 1.5)}
                         </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
               {/* Moderation section */}
               <div className="mt-6 border border-white/10 rounded-2xl bg-[#0a0a0a] overflow-hidden">
                 <div className="p-4 border-b border-white/5 bg-white/[0.02]">
                   <h3 className="font-bold text-white text-sm">Active Moderation Controls</h3>
                 </div>
                 <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                   <div className="flex items-center justify-between p-3 rounded-xl bg-[#151515] border border-white/5 cursor-pointer hover:border-amber-500/30 transition-colors">
                     <div>
                       <span className="font-bold text-sm text-white block">Slow Mode</span>
                       <span className="text-xs text-slate-500">1 msg / 30s</span>
                     </div>
                     <div className="w-10 h-5 rounded-full bg-amber-500 relative transition-colors"><div className="absolute right-1 top-1.5 w-2 h-2 rounded-full bg-black"></div></div>
                   </div>
                   <div className="flex items-center justify-between p-3 rounded-xl bg-[#151515] border border-white/5 cursor-pointer hover:border-white/10 transition-colors">
                     <div>
                       <span className="font-bold text-sm text-white block">Emoji-Only</span>
                       <span className="text-xs text-slate-500">Currently text is allowed</span>
                     </div>
                     <div className="w-10 h-5 rounded-full bg-white/20 relative transition-colors"><div className="absolute left-1 top-1.5 w-2 h-2 rounded-full bg-white"></div></div>
                   </div>
                   <div className="flex items-center justify-between p-3 rounded-xl bg-[#151515] border border-white/5 cursor-pointer hover:border-rose-500/30 transition-colors">
                     <div>
                       <span className="font-bold text-sm text-rose-400 block">Anti-Raid</span>
                       <span className="text-xs text-slate-500">Lock invites & verifications</span>
                     </div>
                     <div className="w-10 h-5 rounded-full bg-rose-500/20 relative transition-colors"><div className="absolute left-1 top-1.5 w-2 h-2 rounded-full bg-rose-500"></div></div>
                   </div>
                 </div>
               </div>
            </div>
        ) : activeTab === 'Chat' ? (
          <div className="flex-1 flex h-[70vh] min-h-[600px] bg-[#0a0a0a] rounded-xl m-2 border border-white/5 overflow-hidden relative">
            {/* Channels Sidebar (Discord style) */}
            <div className="w-56 bg-[#050505] border-r border-white/5 flex flex-col hide-scrollbar overflow-y-auto hidden md:flex">
                <div className="flex items-center justify-between p-3">
                  <div className="font-bold text-xs text-slate-500 uppercase tracking-wider">
                    Text Channels
                  </div>
                </div>
                <div className="px-2 space-y-0.5">
                  {[
                    { id: 'general', name: 'general', unread: false, notifications: 0 },
                    { id: 'help', name: 'help-questions', unread: true, notifications: 3 },
                    { id: 'showcase', name: 'showcase', unread: true, notifications: 0 },
                    { id: 'random', name: 'random-talks', unread: false, notifications: 0 },
                  ].map(chan => (
                    <div 
                      key={chan.id}
                      onClick={() => setActiveChannel(chan.id)}
                      className={`flex items-center justify-between px-2 py-1.5 rounded cursor-pointer transition-colors ${
                        activeChannel === chan.id 
                          ? 'bg-white/10 text-white' 
                          : chan.unread 
                            ? 'text-slate-200 hover:bg-white/5 font-bold' 
                            : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Hash className={`w-4 h-4 ${chan.unread && activeChannel !== chan.id ? 'text-slate-200' : 'text-slate-500'}`} />
                        <span className="text-sm truncate">{chan.name}</span>
                      </div>
                      {chan.notifications > 0 && (
                        <div className="w-4 h-4 rounded-full bg-rose-500 flex items-center justify-center text-[9px] font-bold text-white shrink-0">
                          {chan.notifications}
                        </div>
                      )}
                      {chan.unread && chan.notifications === 0 && activeChannel !== chan.id && (
                        <div className="w-1.5 h-1.5 rounded-full bg-white shrink-0"></div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between p-3 mt-4">
                  <div className="font-bold text-xs text-slate-500 uppercase tracking-wider">
                    Spaces (Live Audio)
                  </div>
                </div>
                 <div className="px-2 space-y-1 mb-4">
                    {['Townhall', 'AMA with Creators'].map((chan, i) => (
                      <div key={chan} className="group">
                        <div className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-white/5 text-slate-400 hover:text-slate-200 cursor-pointer transition-colors">
                          <Mic className="w-4 h-4 text-amber-500" />
                          <span className="text-sm font-bold text-amber-500">{chan}</span>
                        </div>
                        {/* Space Lobby UI Mock */}
                        {i === 0 && (
                          <div className="ml-8 mt-1 flex flex-wrap gap-1.5">
                             <div className="relative group/user cursor-pointer">
                               <img src="https://api.dicebear.com/7.x/bottts/svg?seed=alex" className="w-6 h-6 rounded-full bg-amber-500 ring-2 ring-amber-500/50" alt="alex" />
                             </div>
                             <div className="relative group/user cursor-pointer opacity-70">
                               <img src="https://api.dicebear.com/7.x/bottts/svg?seed=sam" className="w-6 h-6 rounded-full bg-fuchsia-500 ring-2 ring-[#050505]" alt="sam" />
                             </div>
                             <div className="text-xs text-amber-500/70 font-bold ml-1 self-center">+42 listening</div>
                          </div>
                        )}
                      </div>
                    ))}
                 </div>

                <div className="flex items-center justify-between p-3 mt-2">
                  <div className="font-bold text-xs text-slate-500 uppercase tracking-wider">
                    Voice Channels
                  </div>
                </div>
                 <div className="px-2 space-y-1 mb-4">
                    {['Lobby', 'Study Room 1', 'Focus Area'].map((chan, i) => (
                      <div key={chan} className="group">
                        <div className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-white/5 text-slate-400 hover:text-slate-200 cursor-pointer transition-colors">
                          <Mic className="w-4 h-4 text-slate-500" />
                          <span className="text-sm font-medium">{chan}</span>
                        </div>
                        {/* Voice Room Lobby UI Mock - Show floating avatars for Lobby */}
                        {i === 0 && (
                          <div className="ml-8 mt-1 flex flex-wrap gap-1.5">
                             <div className="relative group/user cursor-pointer">
                               <img src="https://api.dicebear.com/7.x/bottts/svg?seed=jay" className="w-6 h-6 rounded-full bg-blue-500 ring-2 ring-[#050505]" alt="jay" />
                               <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-emerald-500 rounded-full ring-1 ring-[#050505]"></div>
                             </div>
                          </div>
                        )}
                      </div>
                    ))}
                 </div>

                 <div className="flex items-center justify-between p-3 mt-2">
                  <div className="font-bold text-xs text-slate-500 uppercase tracking-wider">
                    Events
                  </div>
                  <button className="text-amber-500 hover:text-white transition-colors">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                 <div className="px-2 space-y-1 mb-4">
                    <div className="p-2 border border-amber-500/20 bg-amber-500/5 rounded-lg">
                       <span className="text-xs font-bold text-amber-500 block mb-1">Fri, 8:00 PM</span>
                       <span className="text-sm text-white font-bold block mb-2 leading-tight">Weekly Design Review</span>
                       <button className="w-full py-1.5 bg-white/10 hover:bg-white/20 rounded text-xs font-bold text-white transition-colors">
                         RSVP
                       </button>
                    </div>
                 </div>

                 {/* Current User Voice Control Block */}
                 <div className="mt-auto bg-[#0a0a0a] p-3 border-t border-white/5 flex items-center gap-3">
                    <Avatar src={currentUser.avatar} size="sm" />
                    <div className="flex-1 w-0">
                      <div className="text-xs font-bold text-white truncate">{currentUser.displayName}</div>
                      <div className="text-[10px] text-slate-500 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Online
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button className="p-1.5 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
                        <Mic className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
                        <Settings className="w-4 h-4" />
                      </button>
                    </div>
                 </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col h-full bg-[#0a0a0a]">
              <div className="h-12 border-b border-white/5 flex flex-wrap gap-2 justify-between items-center px-4 shrink-0 bg-[#0a0a0a] z-10 w-full relative">
                 <div className="flex items-center gap-2 truncate">
                   <Hash className="w-5 h-5 text-slate-500" />
                   <span className="font-bold text-white text-[15px] truncate">{activeChannel}</span>
                 </div>
                 <div className="flex items-center gap-2 hidden sm:flex">
                   <div className="flex -space-x-2">
                     <Avatar src="https://api.dicebear.com/7.x/bottts/svg?seed=alex" size="xs" className="ring-2 ring-[#0a0a0a]" />
                     <Avatar src="https://api.dicebear.com/7.x/bottts/svg?seed=sam" size="xs" className="ring-2 ring-[#0a0a0a]" />
                     <Avatar src="https://api.dicebear.com/7.x/bottts/svg?seed=jay" size="xs" className="ring-2 ring-[#0a0a0a]" />
                   </div>
                   <div className="text-xs font-bold text-slate-500 bg-white/5 px-2 py-1 rounded-md">1.2k Online</div>
                 </div>
              </div>

              {/* Pinned Messages Banner */}
              <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 flex items-center justify-between shadow-inner shrink-0 cursor-pointer hover:bg-amber-500/15 transition-colors">
                 <div className="flex items-center gap-2">
                   <Pin className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                   <span className="text-[11px] font-bold text-amber-500 uppercase tracking-widest">Pinned Announcement</span>
                   <div className="w-1 h-1 rounded-full bg-amber-500/50 mx-1"></div>
                   <span className="text-xs font-medium text-slate-300 truncate max-w-xs sm:max-w-md">Hackathon registrations close in 48 hours! Don't forget to submit your teams.</span>
                 </div>
                 <div className="flex items-center gap-1">
                   <span className="text-[10px] text-amber-500/80 font-bold bg-amber-500/10 px-1.5 py-0.5 rounded">View all (3)</span>
                 </div>
              </div>

              <div className="flex-1 p-4 overflow-y-auto space-y-6">
                 {/* Mock Chat Messages */}
                 <div className="flex gap-3 group relative hover:bg-white/[0.01] rounded-xl -mx-2 px-2 py-1 transition-colors">
                   <Avatar src="https://api.dicebear.com/7.x/bottts/svg?seed=kunal" size="sm" />
                   <div className="flex-1">
                     <div className="flex items-baseline gap-2">
                       <span className="font-bold text-amber-500 text-sm hover:underline cursor-pointer">kunal_codes</span>
                       <span className="text-[10px] font-bold uppercase tracking-widest text-[#050505] bg-amber-500 px-1.5 py-0.5 rounded shadow-[0_0_8px_rgba(245,158,11,0.4)]">Admin</span>
                       <span className="text-[10px] text-slate-500">Today at 4:32 PM</span>
                     </div>
                     <p className="text-sm text-slate-200 mt-1">Has anyone tried the new React compiler yet? It's pretty insane how much memoization code we don't need anymore.</p>
                     
                     <div className="flex gap-1 mt-2">
                       <span className="px-2 py-0.5 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-xs cursor-pointer">🔥 5</span>
                       <span className="px-2 py-0.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 rounded border border-indigo-500/20 text-xs cursor-pointer">⚛️ 12</span>
                     </div>
                   </div>
                 </div>

                 <div className="flex gap-3 relative group hover:bg-white/[0.01] rounded-xl -mx-2 px-2 py-1 transition-colors">
                   <Avatar src="https://api.dicebear.com/7.x/bottts/svg?seed=shivam" size="sm" />
                   <div className="flex-1">
                     <div className="flex items-baseline gap-2">
                       <span className="font-bold text-emerald-500 text-sm hover:underline cursor-pointer">shivam_dev</span>
                       <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-900 bg-emerald-500/80 px-1.5 py-0.5 rounded">Core Contributor</span>
                       <span className="text-[10px] text-slate-500">Today at 4:35 PM</span>
                     </div>
                     <p className="text-sm text-slate-200 mt-1">Yeah, I tested it on our data dashboard. Reduced re-renders by like 40% out of the box with zero code changes.</p>
                     
                     {/* Thread Block */}
                     <div className="mt-2 ml-1">
                       <div className="flex items-center gap-2 group/thread cursor-pointer">
                         <CornerDownRight className="w-5 h-5 text-slate-600 mb-2" />
                         <div className="flex-1 bg-[#151515] hover:bg-[#1a1a1a] transition-colors border border-white/5 rounded-xl px-3 py-2 flex items-center gap-3">
                           <div className="flex -space-x-1 shrink-0">
                             <img src="https://api.dicebear.com/7.x/bottts/svg?seed=alex" className="w-5 h-5 rounded-full ring-2 ring-[#151515] group-hover/thread:ring-[#1a1a1a] z-10 bg-amber-500" alt=""/>
                             <img src="https://api.dicebear.com/7.x/bottts/svg?seed=pooja" className="w-5 h-5 rounded-full ring-2 ring-[#151515] group-hover/thread:ring-[#1a1a1a] z-0 bg-rose-500" alt=""/>
                           </div>
                           <div className="flex flex-col flex-1 truncate">
                             <span className="text-xs font-bold text-indigo-400 group-hover/thread:underline">14 Replies</span>
                             <span className="text-[11px] text-slate-500 truncate">Last reply exactly what I was looking for, thx...</span>
                           </div>
                           <span className="text-[10px] font-bold text-slate-600 hidden sm:block">View Thread</span>
                         </div>
                       </div>
                     </div>
                   </div>
                 </div>

                 {/* Mock Poll in Chat */}
                 <div className="flex gap-3 mt-6">
                   <Avatar src="https://api.dicebear.com/7.x/bottts/svg?seed=pooja" size="sm" />
                   <div className="w-full max-w-sm">
                     <div className="flex items-baseline gap-2">
                       <span className="font-bold text-fuchsia-500 text-sm hover:underline cursor-pointer">pooja_techie</span>
                       <span className="text-[10px] text-slate-500">Today at 4:40 PM</span>
                     </div>
                     <p className="text-sm text-slate-200 mt-1">Quick poll before the meeting:</p>
                     <div className="mt-2 space-y-1.5 p-3 bg-white/5 rounded-xl border border-white/10">
                       <div className="font-medium text-xs text-slate-400 mb-2 uppercase tracking-wider">Poll: Tabs or Spaces?</div>
                       
                       <div className="relative overflow-hidden rounded-lg border border-white/10 p-2 flex items-center justify-between hover:bg-white/5 cursor-pointer z-10 bg-[#151515]">
                         <div className="relative z-10 flex items-center gap-2 w-full">
                           <span className="font-bold text-amber-500 text-xs flex gap-1 items-center">Tabs (Obviously) <CheckCheck className="w-3 h-3"/></span>
                           <span className="ml-auto text-xs text-slate-400 font-bold">82%</span>
                         </div>
                         <div className="absolute top-0 left-0 bottom-0 opacity-20 bg-amber-500" style={{ width: '82%' }}></div>
                       </div>
                       
                       <div className="relative overflow-hidden rounded-lg border border-white/10 p-2 flex items-center justify-between hover:bg-white/5 cursor-pointer bg-transparent">
                         <div className="relative z-10 flex items-center gap-2 w-full">
                           <span className="text-white text-xs">Spaces</span>
                           <span className="ml-auto text-xs text-slate-400">18%</span>
                         </div>
                         <div className="absolute top-0 left-0 bottom-0 opacity-20 bg-white" style={{ width: '18%' }}></div>
                       </div>
                       <div className="text-[10px] text-slate-500 mt-1">142 Votes</div>
                     </div>
                     <div className="flex gap-1 mt-2">
                       <span className="px-2 py-0.5 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-xs cursor-pointer">😂 3</span>
                     </div>
                   </div>
                 </div>
                 
                 <div className="h-4"></div>
              </div>
              
              <div className="p-3 border-t border-white/5 bg-[#0f0f0f] w-full shrink-0">
                <div className="flex items-center gap-2 bg-[#1a1a1a] rounded-xl border border-white/10 px-3 py-2 flex-wrap sm:flex-nowrap focus-within:border-amber-500/50 transition-colors focus-within:ring-1 focus-within:ring-amber-500/50">
                  <input 
                    type="text" 
                    placeholder={`Message #${activeChannel}...`}
                    className="flex-1 bg-transparent border-none text-sm focus:outline-none text-white placeholder-slate-500 min-w-[150px]"
                  />
                  <button className="p-1.5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors shrink-0">
                     <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === 'Rooms' ? (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 relative z-10 p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 to-[#0a0a0a] border border-amber-500/20">
               <div>
                 <h2 className="text-xl font-bold text-white flex items-center gap-2">
                   <Mic className="w-5 h-5 text-amber-500" /> Community Spaces & Stages
                 </h2>
                 <p className="text-sm text-slate-400 mt-1">Host live audio rooms, video streams, and schedule community events.</p>
               </div>
               <Button variant="primary" onClick={() => setIsCreateModalOpen(true)} className="py-3 px-6 rounded-xl font-bold flex items-center justify-center gap-2 shrink-0 shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-all whitespace-nowrap bg-amber-500 text-black hover:bg-amber-400">
                 <Radio className="w-4 h-4" /> Go Live / Create Room
               </Button>
             </div>

             <div className="space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" /> Live Now
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Space Card */}
                  <div className="p-5 rounded-2xl border border-rose-500/30 bg-gradient-to-br from-[#150a0a] to-[#0a0a0a] hover:border-rose-500/50 transition-colors cursor-pointer group">
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-[10px] font-bold text-rose-500 tracking-widest uppercase bg-rose-500/10 px-2 py-1 rounded inline-flex items-center gap-1.5 border border-rose-500/20"><Radio className="w-3 h-3" /> Live Event</span>
                      <div className="flex items-center gap-1 text-xs font-bold text-slate-400 bg-black/50 px-2 py-1 rounded-full"><Users className="w-3.5 h-3.5" /> 1,242 listening</div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-rose-400 transition-colors">Y Combinator Pre-launch Feedback Session</h3>
                    <p className="text-sm text-slate-400 mb-6 truncate">Topic: Startups & Founding • Hosted by alex_founder</p>

                    <div className="bg-[#111] p-3 rounded-xl flex items-center justify-between border border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="flex -space-x-2">
                          <Avatar src="https://api.dicebear.com/7.x/identicon/svg?seed=alex" size="sm" className="ring-2 ring-[#111]" />
                          <Avatar src="https://api.dicebear.com/7.x/identicon/svg?seed=sam" size="sm" className="ring-2 ring-[#111] opacity-80" />
                          <Avatar src="https://api.dicebear.com/7.x/identicon/svg?seed=jay" size="sm" className="ring-2 ring-[#111] opacity-60" />
                        </div>
                        <span className="text-xs text-slate-500 font-medium">+12 speakers</span>
                      </div>
                      <Button variant="outline" className="rounded-full text-xs py-1.5 px-4 h-auto border-rose-500/30 text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/50">Tune In</Button>
                    </div>
                  </div>
                </div>
             </div>

             <div className="space-y-4 pt-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-indigo-400" /> Scheduled Stages
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: "Weekly Design Review", host: "david_ui", capacity: "0/50", time: "Tonight, 8:00 PM", cat: "Design" },
                    { title: "Building accessible components", host: "a11y_expert", capacity: "Unlimited", time: "Tomorrow, 2:00 PM", cat: "Engineering" },
                  ].map((space, i) => (
                    <div key={i} className="p-5 rounded-2xl border border-white/10 bg-[#0f0f0f] hover:border-indigo-500/30 transition-colors group cursor-pointer lg:flex justify-between items-center gap-4">
                      <div className="flex-1 mb-4 lg:mb-0">
                        <div className="flex gap-2 items-center mb-2">
                           <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">{space.cat}</span>
                           <span className="text-xs text-slate-500 flex items-center gap-1"><Users className="w-3 h-3" /> {space.capacity}</span>
                        </div>
                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">{space.title}</h3>
                        <p className="text-xs text-slate-500">Hosted by @{space.host} • {space.time}</p>
                      </div>
                      <div className="flex gap-2 shrink-0 w-full lg:w-auto">
                        <Button variant="secondary" className="flex-1 lg:flex-none rounded-xl text-sm py-2 px-4 whitespace-nowrap">RSVP</Button>
                      </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        ) : (
          <div className="flex flex-col">
            {isLoading ? (
               <div className="p-4 space-y-6">
                 {[1, 2, 3].map((_, i) => (
                    <div key={i} className="flex gap-4">
                      <Skeleton className="w-10 h-10 rounded-full shrink-0" />
                      <div className="flex-1 space-y-3">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-20 w-full" />
                        <div className="flex gap-4">
                           <Skeleton className="h-4 w-12" />
                           <Skeleton className="h-4 w-12" />
                        </div>
                      </div>
                    </div>
                 ))}
               </div>
            ) : communityPosts.length > 0 ? (
              communityPosts.map((post) => (
                <FeedCard key={post.id} post={post} />
              ))
            ) : (
                <div className="text-center py-20">
                    <p className="text-slate-500">No posts in this colony yet.</p>
                </div>
            )}
          </div>
        )}
      </div>

      <CreateRoomModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
      />
    </div>
  );
}
