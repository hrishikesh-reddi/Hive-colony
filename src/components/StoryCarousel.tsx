import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_STORIES, currentUser } from '../data/mock';
import { Avatar } from './ui/Avatar';
import { Plus, X } from 'lucide-react';
import { Story } from '../types';

export function StoryCarousel() {
  const [stories, setStories] = useState<Story[]>(MOCK_STORIES);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Viewer state
  const [activeStoryIdx, setActiveStoryIdx] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  const handleAddStory = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      
      const newStory: Story = {
        id: `s_new_${Date.now()}`,
        author: currentUser,
        media: url, // in real app we'd upload
        viewed: true,
        createdAt: new Date().toISOString(),
      };
      
      setStories(prev => [newStory, ...prev]);
    }
  };

  const openStory = (index: number) => {
    setActiveStoryIdx(index);
    setProgress(0);
    // mark as viewed
    const newStories = [...stories];
    newStories[index] = { ...newStories[index], viewed: true };
    setStories(newStories);
  };

  const closeViewer = () => {
    setActiveStoryIdx(null);
    setProgress(0);
  };

  useEffect(() => {
    if (activeStoryIdx !== null) {
      const duration = 5000; // 5 seconds per story
      const interval = 50; // update every 50ms
      const step = (interval / duration) * 100;
      
      const timer = setInterval(() => {
        setProgress(prev => {
          if (prev + step >= 100) {
            // next story
            if (activeStoryIdx < stories.length - 1) {
              setActiveStoryIdx(activeStoryIdx + 1);
              return 0; // reset progress
            } else {
              closeViewer(); // close if end
              return 100;
            }
          }
          return prev + step;
        });
      }, interval);
      
      return () => clearInterval(timer);
    }
  }, [activeStoryIdx, stories.length]);

  return (
    <>
    <div className="w-full mb-6 pb-2 overflow-x-auto hide-scrollbar">
      <div className="flex gap-4 px-2">
        {/* Create Story card */}
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="flex flex-col items-center gap-2 cursor-pointer group flex-shrink-0 w-20"
        >
          <div className="relative w-16 h-16 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center bg-white/5 group-hover:border-amber-500/50 transition-colors">
            <Plus className="w-6 h-6 text-slate-400 group-hover:text-amber-500 transition-colors" />
            <Avatar src={currentUser.avatar} alt="You" size="sm" className="absolute bottom-0 right-0 w-6 h-6 border-2 border-[#050505]" />
          </div>
          <span className="text-xs font-bold text-slate-300">Add Story</span>
          <input 
             type="file" 
             className="hidden" 
             ref={fileInputRef} 
             accept="image/*,video/*"
             capture="environment"
             onChange={handleAddStory}
          />
        </div>

        {/* Existing Stories */}
        {stories.map((story, i) => {
          // Check 24h expiry
          const isExpired = new Date(story.createdAt).getTime() < Date.now() - 24 * 60 * 60 * 1000;
          if (isExpired) return null;

          return (
            <div key={story.id} onClick={() => openStory(i)} className="flex flex-col items-center gap-2 cursor-pointer group flex-shrink-0 w-20">
              <div className={`p-0.5 rounded-full ${story.viewed ? 'bg-white/10' : 'bg-gradient-to-tr from-amber-500 to-orange-600'}`}>
                <div className="bg-[#050505] p-0.5 rounded-full">
                  <Avatar 
                    src={story.author.avatar} 
                    alt={story.author.displayName} 
                    size="lg" 
                    className="w-14 h-14 object-cover rounded-full"
                  />
                </div>
              </div>
              <span className={`text-xs truncate w-full text-center ${story.viewed ? 'text-slate-500' : 'text-slate-200 font-bold'}`}>
                {story.author.displayName.split(' ')[0]}
              </span>
            </div>
          );
        })}
      </div>
    </div>

    {/* Story Viewer */}
    <AnimatePresence>
      {activeStoryIdx !== null && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center"
        >
           {/* Progress Bars */}
           <div className="absolute top-0 left-0 w-full p-4 flex gap-1 z-10">
             {stories.map((s, i) => (
                <div key={s.id} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                   <motion.div 
                     className="h-full bg-white"
                     initial={{ width: i < activeStoryIdx ? '100%' : '0%' }}
                     animate={{ width: i === activeStoryIdx ? `${progress}%` : i < activeStoryIdx ? '100%' : '0%' }}
                     transition={{ duration: 0 }}
                   />
                </div>
             ))}
           </div>
           
           {/* Header */}
           <div className="absolute top-8 left-0 w-full p-4 flex items-center justify-between z-10 bg-gradient-to-b from-black/50 to-transparent">
             <div className="flex items-center gap-2">
               <Avatar src={stories[activeStoryIdx].author.avatar} size="sm" />
               <span className="font-bold text-white text-sm">{stories[activeStoryIdx].author.displayName}</span>
               <span className="text-slate-300 text-xs ml-2">
                 {/* fake time since */}
                 1h
               </span>
             </div>
             <button onClick={closeViewer} className="p-2 bg-black/20 hover:bg-black/50 rounded-full text-white transition-colors">
               <X className="w-6 h-6" />
             </button>
           </div>

           {/* Story Media (clicking right half vs left half could navigate, but simple for now) */}
           <div 
             className="w-full h-full sm:max-w-md bg-[#111] relative flex items-center justify-center overflow-hidden"
             onClick={(e) => {
                // simple navigation
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                if (x > rect.width / 2) {
                   if (activeStoryIdx < stories.length - 1) {
                     setActiveStoryIdx(activeStoryIdx + 1);
                     setProgress(0);
                   } else {
                     closeViewer();
                   }
                } else {
                   if (activeStoryIdx > 0) {
                     setActiveStoryIdx(activeStoryIdx - 1);
                     setProgress(0);
                   }
                }
             }}
           >
              <img 
                src={stories[activeStoryIdx].media} 
                alt="Story" 
                className="w-full h-full object-cover"
              />
           </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
