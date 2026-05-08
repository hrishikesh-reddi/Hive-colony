import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, X, Radio, Hash } from 'lucide-react';
import { Button } from './ui/Button';

interface CreateRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES = [
  'Startups & Founding',
  'Engineering',
  'Design & UI/UX',
  'Marketing & Growth',
  'Crypto & Web3',
  'Gaming & IndieDev',
  'Creator Economy',
  'Other'
];

export function CreateRoomModal({ isOpen, onClose }: CreateRoomModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [capacity, setCapacity] = useState('0'); // 0 means unlimited
  const [isScheduled, setIsScheduled] = useState(false);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-xl bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-white/5 flex items-center justify-between sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-md z-10">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Radio className="w-5 h-5 text-rose-500" />
              Create a Space
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 sm:p-6 overflow-y-auto hide-scrollbar space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2">Space Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What do you want to talk about?"
                className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium text-lg"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2">Description (Optional)</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add some context for your listeners..."
                className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all min-h-[100px] resize-none"
              />
            </div>

            {/* Category / Topic */}
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2 flex items-center gap-2">
                <Hash className="w-4 h-4 text-amber-500" />
                Select a Topic
              </label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors border ${
                      selectedCategory === cat 
                        ? 'bg-amber-500/10 text-amber-500 border-amber-500/30' 
                        : 'bg-[#111] text-slate-400 border-white/5 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Settings block */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div>
                  <label className="block text-sm font-bold text-slate-300 mb-2">Capacity</label>
                  <select 
                     value={capacity}
                     onChange={(e) => setCapacity(e.target.value)}
                     className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500"
                  >
                     <option value="0">Unlimited</option>
                     <option value="10">10 Listeners</option>
                     <option value="50">50 Listeners</option>
                     <option value="100">100 Listeners</option>
                  </select>
               </div>
               <div>
                  <label className="block text-sm font-bold text-slate-300 mb-2">Type</label>
                  <div className="flex gap-2">
                     <button
                        onClick={() => setIsScheduled(false)}
                        className={`flex-1 rounded-xl px-4 py-3 text-sm font-bold transition-colors border ${!isScheduled ? 'bg-rose-500/10 text-rose-500 border-rose-500/30' : 'bg-[#111] text-slate-400 border-white/5 hover:border-white/20'}`}
                     >
                       Go Live Now
                     </button>
                     <button
                        onClick={() => setIsScheduled(true)}
                        className={`flex-1 rounded-xl px-4 py-3 text-sm font-bold transition-colors border ${isScheduled ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30' : 'bg-[#111] text-slate-400 border-white/5 hover:border-white/20'}`}
                     >
                       Schedule
                     </button>
                  </div>
               </div>
            </div>

            {isScheduled && (
               <div className="animate-in fade-in slide-in-from-top-2">
                 <label className="block text-sm font-bold text-slate-300 mb-2">Start Time</label>
                 <input 
                   type="datetime-local" 
                   className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500"
                 />
               </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 sm:p-6 border-t border-white/5 flex gap-3 z-10 bg-[#0a0a0a]">
            <Button variant="ghost" className="flex-1" onClick={onClose}>
              Cancel
            </Button>
            <Button 
               variant="primary" 
               className="flex-1 disabled:opacity-50 disabled:cursor-not-allowed bg-amber-500 text-black hover:bg-amber-400"
               disabled={!title.trim() || !selectedCategory}
            >
              {isScheduled ? 'Schedule Space' : 'Go Live Now'}
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
