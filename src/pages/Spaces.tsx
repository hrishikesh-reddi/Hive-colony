import React, { useState } from 'react';
import { Mic, Users, Plus, PlayCircle, Clock, Calendar, CheckCheck, Ear, ArrowUpRight, Search } from 'lucide-react';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { CreateRoomModal } from '../components/CreateRoomModal';

export function Spaces() {
  const [activeTab, setActiveTab] = useState<'live' | 'upcoming' | 'recorded'>('live');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="flex flex-col h-full overflow-y-auto hide-scrollbar">
      {/* Header */}
      <div className="p-4 sm:p-6 border-b border-white/5 sticky top-0 bg-[#050505]/80 backdrop-blur-md z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Mic className="w-6 h-6 text-amber-500" />
              Spaces
            </h1>
            <p className="text-sm text-slate-400 mt-1">Live audio rooms and stage events across colonies.</p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:min-w-[200px]">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search spaces..."
                className="w-full bg-[#111] border border-white/10 rounded-full pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
               />
            </div>
            <Button variant="primary" className="rounded-full shrink-0 flex items-center gap-2" onClick={() => setIsCreateModalOpen(true)}>
              <Plus className="w-4 h-4" /> <span className="hidden sm:inline">Create Room</span>
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 mt-6 border-b border-white/5">
          {['live', 'upcoming', 'recorded'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`pb-3 text-sm font-bold capitalize transition-colors relative ${
                activeTab === tab ? 'text-amber-500' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-6 pb-24">
        {activeTab === 'live' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              Happening Now
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Space Card */}
              <div className="p-5 rounded-2xl border border-rose-500/30 bg-gradient-to-br from-[#150a0a] to-[#0a0a0a] hover:border-rose-500/50 transition-colors cursor-pointer group">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-[10px] font-bold text-rose-500 tracking-widest uppercase bg-rose-500/10 px-2 py-1 rounded inline-flex items-center gap-1.5"><Ear className="w-3 h-3" /> Live</span>
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-400 bg-black/50 px-2 py-1 rounded-full"><Users className="w-3.5 h-3.5" /> 1,242 listening</div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-rose-400 transition-colors">Y Combinator Pre-launch Feedback Session</h3>
                <p className="text-sm text-slate-400 mb-6 truncate">h/startups • Hosted by alex_founder</p>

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

              {/* Space Card 2 */}
              <div className="p-5 rounded-2xl border border-amber-500/20 bg-gradient-to-br from-[#100c05] to-[#0a0a0a] hover:border-amber-500/30 transition-colors cursor-pointer group">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-[10px] font-bold text-amber-500 tracking-widest uppercase bg-amber-500/10 px-2 py-1 rounded inline-flex items-center gap-1.5"><Ear className="w-3 h-3" /> Live</span>
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-400 bg-black/50 px-2 py-1 rounded-full"><Users className="w-3.5 h-3.5" /> 342 listening</div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-amber-400 transition-colors">Indie Game Playtest: Cyberpunk Farm</h3>
                <p className="text-sm text-slate-400 mb-6 truncate">h/indiedev • Hosted by pixel_master</p>

                <div className="bg-[#111] p-3 rounded-xl flex items-center justify-between border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <Avatar src="https://api.dicebear.com/7.x/bottts/svg?seed=pixel" size="sm" className="ring-2 ring-[#111] bg-emerald-500" />
                      <Avatar src="https://api.dicebear.com/7.x/bottts/svg?seed=user1" size="sm" className="ring-2 ring-[#111] bg-fuchsia-500" />
                    </div>
                    <span className="text-xs text-slate-500 font-medium">+4 speakers</span>
                  </div>
                  <Button variant="outline" className="rounded-full text-xs py-1.5 px-4 h-auto border-amber-500/30 text-amber-400 hover:bg-amber-500/10 hover:border-amber-500/50">Tune In</Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'upcoming' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-400" />
              Scheduled Spaces
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: "React 19 Deep Dive", host: "react_core", community: "h/react", time: "Today, 8:00 PM" },
                { title: "Design System Q&A", host: "ui_wizard", community: "h/design", time: "Tomorrow, 2:00 PM" },
                { title: "SaaS Pricing Tear-downs", host: "growth_hacker", community: "h/saas", time: "Fri, 10:00 AM" }
              ].map((space, i) => (
                <div key={i} className="p-5 rounded-2xl border border-white/10 bg-[#0f0f0f] hover:border-indigo-500/30 transition-colors group cursor-pointer">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {space.time}
                    </div>
                    <button className="text-slate-500 hover:text-white transition-colors">
                      <Calendar className="w-4 h-4" />
                    </button>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">{space.title}</h3>
                  <p className="text-xs text-slate-500 mb-6">{space.community} • Hosted by @{space.host}</p>
                  
                  <div className="flex gap-2">
                    <Button variant="secondary" className="flex-1 rounded-xl text-sm py-2">Remind me</Button>
                    <Button variant="outline" className="rounded-xl px-4"><ArrowUpRight className="w-4 h-4" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'recorded' && (
          <div className="space-y-6">
             <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <PlayCircle className="w-5 h-5 text-emerald-400" />
              Recent Masterclasses & Replays
            </h2>
            <div className="space-y-3">
              {[
                { title: "How I grew my MRR to 10k in 3 months", host: "saas_founder", duration: "1h 45m" },
                { title: "Building accessible components from scratch", host: "a11y_expert", duration: "45m" },
                { title: "Weekly Startup Pitch Deck Roasts", host: "vc_shark", duration: "2h 10m" },
              ].map((rec, i) => (
                <div key={i} className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl border border-white/10 bg-[#0a0a0a] hover:bg-[#111] transition-colors cursor-pointer group">
                  <div className="w-full sm:w-48 h-32 sm:h-24 bg-gradient-to-br from-emerald-900/40 to-[#050505] rounded-lg border border-white/5 flex items-center justify-center relative overflow-hidden group-hover:border-emerald-500/30">
                     <PlayCircle className="w-8 h-8 text-emerald-500/50 group-hover:text-emerald-500 transition-colors" />
                     <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-0.5 rounded text-[10px] font-bold text-white font-mono">{rec.duration}</div>
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="text-white font-bold text-base group-hover:text-emerald-400 transition-colors">{rec.title}</h3>
                    <p className="text-sm text-slate-500 mt-1">Hosted by @{rec.host}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider bg-white/5 px-2 py-1 rounded">Replay</span>
                      <span className="text-xs text-slate-500">1.2k listens</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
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
