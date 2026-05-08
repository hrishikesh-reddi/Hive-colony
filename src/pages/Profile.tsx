import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { currentUser, MOCK_POSTS } from '../data/mock';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { FeedCard } from '../components/FeedCard';
import { MapPin, Link as LinkIcon, Calendar, Grid, Image as ImageIcon, Bookmark, Code2, GitMerge, Flame, Star, ShieldCheck, Github } from 'lucide-react';
import { cn } from '../lib/utils';

const generateHeatmapData = () => {
  const weeks = 20;
  const daysPerWeek = 7;
  const data = [];
  for (let w = 0; w < weeks; w++) {
    const week = [];
    for (let d = 0; d < daysPerWeek; d++) {
      // 0 to 4 level of activity
      week.push(Math.floor(Math.random() * 5));
    }
    data.push(week);
  }
  return data;
};

const getHeatmapColor = (level: number) => {
  switch(level) {
    case 1: return 'bg-amber-900/40';
    case 2: return 'bg-amber-700/60';
    case 3: return 'bg-amber-500/80';
    case 4: return 'bg-amber-400';
    default: return 'bg-white/5'; // Level 0
  }
};

const skills = [
  { name: 'React', level: 'Expert', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  { name: 'TypeScript', level: 'Expert', color: 'bg-blue-600/20 text-blue-300 border-blue-600/30' },
  { name: 'Node.js', level: 'Advanced', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  { name: 'Tailwind CSS', level: 'Expert', color: 'bg-teal-500/20 text-teal-400 border-teal-500/30' },
  { name: 'GraphQL', level: 'Intermediate', color: 'bg-pink-500/20 text-pink-400 border-pink-500/30' },
  { name: 'PostgreSQL', level: 'Advanced', color: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30' },
  { name: 'Framer Motion', level: 'Intermediate', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  { name: 'Docker', level: 'Intermediate', color: 'bg-sky-500/20 text-sky-400 border-sky-500/30' },
  { name: 'Next.js', level: 'Advanced', color: 'bg-zinc-500/20 text-zinc-300 border-zinc-500/30' },
];

export function Profile() {
  const user = currentUser; // In real app, fetch based on URL param
  
  const userPosts = MOCK_POSTS.filter(p => p.author.id === user.id);
  const heatmapData = useMemo(() => generateHeatmapData(), []);
  
  const [activeTab, setActiveTab] = useState('Posts');
  const [showAllSkills, setShowAllSkills] = useState(false);

  return (
    <div className="w-full">
      {/* Cover Image */}
      <div className="h-48 sm:h-64 w-full relative sm:rounded-b-2xl overflow-hidden glass-card !border-t-0 p-0 !rounded-t-none">
        {user.coverImage ? (
          <img src={user.coverImage} className="w-full h-full object-cover" alt="Cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-[#0a0a0a] to-[#111]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent"></div>
        {/* Profile Live Stream Indicator Mock */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-rose-500/10 border border-rose-500/20 backdrop-blur-md px-3 py-1.5 rounded-full cursor-pointer hover:bg-rose-500/20 transition-colors">
          <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></div>
          <span className="text-xs font-bold text-rose-500 tracking-wider">LIVE</span>
        </div>
      </div>

      {/* Profile Header */}
      <div className="px-4 sm:px-6 relative mb-8">
        <div className="flex justify-between items-start">
          <div className="relative -mt-16 sm:-mt-20">
            <div className="p-1.5 bg-[#050505] rounded-full inline-block relative">
              <Avatar src={user.avatar} size="xl" className="w-24 h-24 sm:w-32 sm:h-32" />
              <div className="absolute bottom-2 right-2 w-4 h-4 bg-emerald-500 border-2 border-[#050505] rounded-full z-10 hidden sm:block"></div>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button variant="secondary" className="rounded-xl font-bold">Edit Profile</Button>
          </div>
        </div>

        <div className="mt-3">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            {user.displayName}
            <span title="Verified Creator">
              <ShieldCheck className="w-6 h-6 text-blue-500 fill-blue-500/20" />
            </span>
          </h1>
          <p className="text-slate-500 text-sm mb-4">@{user.username}</p>

          <div className="flex flex-wrap gap-2 mb-4">
             <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 text-amber-500 rounded-full border border-amber-500/20 text-sm font-bold">
               <Star className="w-4 h-4 fill-amber-500" /> 14.2k Karma
             </div>
             <div className="flex items-center gap-1.5 px-3 py-1 bg-orange-500/10 text-orange-500 rounded-full border border-orange-500/20 text-sm font-bold">
               <Flame className="w-4 h-4 fill-orange-500" /> 124 Day Streak
             </div>
             <div className="flex items-center gap-1.5 px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full border border-purple-500/20 text-sm font-bold">
               🏅 Top 1% Contributor
             </div>
          </div>
          
          <p className="text-slate-300 text-[15px] max-w-2xl leading-relaxed whitespace-pre-wrap">
            {user.bio}
          </p>

          <div className="flex flex-wrap gap-y-2 gap-x-4 mt-4 text-slate-400 text-sm">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" /> San Francisco, CA
            </div>
            <div className="flex items-center gap-1.5">
              <LinkIcon className="w-4 h-4" /> <a href="#" className="text-amber-500 hover:underline">dev.to/kartik</a>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> Joined September 2024
            </div>
          </div>

          <div className="flex gap-6 mt-4">
            <div className="flex items-baseline gap-1.5">
              <span className="font-bold text-white text-lg">{user.stats.following}</span> 
              <span className="text-slate-500 text-sm">Following</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-bold text-white text-lg">{(user.stats.followers / 1000).toFixed(1)}K</span> 
              <span className="text-slate-500 text-sm">Followers</span>
            </div>
          </div>

          {/* Fake QR Data */}
          <div className="mt-6 p-4 rounded-xl border border-white/10 bg-[#0f0f0f] flex items-center gap-4 max-w-sm">
            <div className="bg-white p-1 rounded-lg">
              <img src={`https://api.dicebear.com/7.x/identicon/svg?seed=${user.username}&backgroundColor=ffffff`} className="w-16 h-16" alt="QR Code" />
            </div>
            <div>
              <h3 className="font-bold text-white mb-1 tracking-wider text-sm uppercase">Quick Add</h3>
              <p className="text-xs text-slate-400">Scan this code to add me directly on Hermes Network.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-8">
            {/* Skills & Tech Stack */}
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-white font-bold">
                   <Code2 className="w-5 h-5 text-amber-500" />
                   <h3>Tech Stack & Skills</h3>
                </div>
                {skills.length > 5 && (
                  <button 
                    onClick={() => setShowAllSkills(!showAllSkills)}
                    className="text-xs font-bold text-amber-500 hover:text-amber-400 transition-colors"
                  >
                    {showAllSkills ? 'Show Less' : 'Show All'}
                  </button>
                )}
              </div>
              <div className="flex gap-2 flex-col">
                {(showAllSkills ? skills : skills.slice(0, 5)).map(skill => (
                   <div key={skill.name} className="flex items-center justify-between px-3 py-2 border border-white/10 rounded-xl bg-[#0a0a0a]/50 hover:bg-white/5 transition-colors">
                     <div className="flex items-center gap-3">
                       <span className={`w-2 h-2 rounded-full ${skill.color.split(' ')[0]}`} />
                       <span className="text-sm font-bold text-white shrink-0">{skill.name}</span>
                     </div>
                     <span className="text-xs font-bold text-slate-500">{skill.level}</span>
                   </div>
                ))}
              </div>
            </div>

            {/* Contribution Heatmap */}
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] flex flex-col justify-between overflow-hidden relative group">
               <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-[#0a0a0a]/50 pointer-events-none" />
               <div className="flex justify-between items-center mb-4 text-white font-bold relative z-10">
                 <div className="flex items-center gap-2">
                   <div className="bg-white/10 p-1.5 rounded-lg border border-white/10">
                    <Github className="w-5 h-5 text-white" />
                   </div>
                   <div>
                     <h3 className="flex items-center gap-2">GitHub Activity <ShieldCheck className="w-4 h-4 text-emerald-500 fill-emerald-500/20" /></h3>
                     <span className="text-[10px] text-slate-400 font-medium tracking-wide">Syncing from @{user.username}</span>
                   </div>
                 </div>
                 <div className="text-right">
                   <span className="text-sm font-bold text-amber-500 block">1,204</span>
                   <span className="text-[10px] text-slate-500 uppercase tracking-wider">Contributions</span>
                 </div>
               </div>
               <div className="flex gap-1 overflow-x-auto hide-scrollbar">
                  {heatmapData.map((week, wIdx) => (
                    <div key={`w-${wIdx}`} className="flex flex-col gap-1 shrink-0">
                      {week.map((day, dIdx) => (
                        <div 
                          key={`d-${wIdx}-${dIdx}`} 
                          className={`w-3.5 h-3.5 rounded-sm ${getHeatmapColor(day)} transition-colors hover:ring-1 hover:ring-white/50 cursor-pointer`}
                          title={`${day} contributions`}
                        />
                      ))}
                    </div>
                  ))}
               </div>
               <div className="flex items-center justify-between mt-3 text-xs text-slate-500">
                 <span>Less</span>
                 <div className="flex gap-1">
                   <div className="w-3 h-3 rounded-sm bg-white/5"></div>
                   <div className="w-3 h-3 rounded-sm bg-amber-900/40"></div>
                   <div className="w-3 h-3 rounded-sm bg-amber-700/60"></div>
                   <div className="w-3 h-3 rounded-sm bg-amber-500/80"></div>
                   <div className="w-3 h-3 rounded-sm bg-amber-400"></div>
                 </div>
                 <span>More</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 mb-6 relative overflow-x-auto hide-scrollbar">
        {['Posts', 'Projects', 'Media', 'Saved'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 min-w-[100px] pb-4 font-medium transition-colors flex justify-center items-center gap-2",
              activeTab === tab ? "text-white border-b-2 border-amber-500" : "text-slate-500 hover:text-slate-300 hover:bg-white/5 border-b-2 border-transparent"
            )}
          >
            {tab === 'Posts' && <Grid className={cn("w-4 h-4", activeTab === tab ? "text-amber-500" : "")} />}
            {tab === 'Projects' && <Code2 className={cn("w-4 h-4", activeTab === tab ? "text-amber-500" : "")} />}
            {tab === 'Media' && <ImageIcon className={cn("w-4 h-4", activeTab === tab ? "text-amber-500" : "")} />}
            {tab === 'Saved' && <Bookmark className={cn("w-4 h-4", activeTab === tab ? "text-amber-500" : "")} />}
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content Area */}
      <div className="flex flex-col pb-20">
        {activeTab === 'Posts' && (
          <>
            {userPosts.map((post) => (
              <FeedCard key={post.id} post={post} />
            ))}
          </>
        )}

        {activeTab === 'Projects' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-5 rounded-2xl border border-white/10 bg-[#0f0f0f] hover:border-amber-500/30 transition-colors group cursor-pointer block">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center border border-white/5">
                    <Code2 className="w-6 h-6 text-indigo-400" />
                  </div>
                  <span className="flex items-center gap-1 text-xs font-bold text-slate-400 bg-white/5 px-2 py-1 rounded-full"><Star className="w-3 h-3" /> 124</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-500 transition-colors">Hermes CLI Tool</h3>
                <p className="text-sm text-slate-400 mb-4 line-clamp-2">A command line interface for managing your Hermes configurations, deploying agents, and monitoring logs.</p>
                <div className="flex gap-2">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-amber-500 bg-amber-500/10 px-2 py-1 rounded">TypeScript</span>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-blue-500 bg-blue-500/10 px-2 py-1 rounded">Node.js</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {(activeTab === 'Media' || activeTab === 'Saved') && (
           <div className="text-center py-20 text-slate-500">
             <p>Nothing to see here yet.</p>
           </div>
        )}
      </div>
    </div>
  );
}
