import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Hexagon, Image as ImageIcon } from 'lucide-react';
import { Button } from './ui/Button';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

interface CreateCommunityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateCommunityModal({ isOpen, onClose }: CreateCommunityModalProps) {
  const { addCommunity } = useAppContext();
  const navigate = useNavigate();
  
  const [displayName, setDisplayName] = useState('');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!displayName.trim() || !description.trim()) {
      toast.error('Please fill in all fields', {
        style: { background: '#0f0f0f', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }
      });
      return;
    }

    const nameSlug = displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    if (!nameSlug) {
      toast.error('Invalid colony name');
      return;
    }

    const newCommunity = {
      id: `c_${Date.now()}`,
      name: nameSlug,
      displayName: displayName.trim(),
      description: description.trim(),
      avatar: `https://api.dicebear.com/7.x/shapes/svg?seed=${nameSlug}&backgroundColor=f59e0b`,
      members: 1,
      isJoined: true
    };

    addCommunity(newCommunity);
    toast.success(`Colony h/${nameSlug} created!`, {
      style: { background: '#0f0f0f', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }
    });
    
    setDisplayName('');
    setDescription('');
    onClose();
    navigate(`/h/${nameSlug}`);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#050505]/80 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-[#0f0f0f] border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-tr from-amber-500 to-orange-600 p-1.5 rounded-lg">
                <Hexagon className="w-5 h-5 text-[#0a0a0a] fill-[#0a0a0a]/20" />
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-wider">Create Colony</h2>
            </div>
            <button 
              onClick={onClose}
              className="text-slate-500 hover:text-white transition-colors p-1 rounded-full hover:bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Colony Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-slate-500 font-bold">h/</span>
                </div>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  maxLength={25}
                  required
                  className="block w-full pl-9 pr-4 py-3 bg-[#050505] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all font-medium"
                  placeholder="Cyberpunk2077"
                />
              </div>
              <p className="text-[10px] text-slate-500 ml-1 mt-1">Names cannot have spaces or special characters (auto-formatted).</p>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={3}
                className="block w-full px-4 py-3 bg-[#050505] border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all resize-none text-sm"
                placeholder="What is this colony about?"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Avatar & Theme</label>
              <div className="flex items-center gap-4 mt-2">
                <div className="w-16 h-16 rounded-xl bg-[#050505] border border-white/10 border-dashed flex items-center justify-center text-slate-600 hover:text-amber-500 hover:border-amber-500 cursor-pointer transition-colors">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <div className="flex-1 text-xs text-slate-500">
                  <p className="mb-1">For now, we'll auto-generate a cool geometric avatar based on your colony name.</p>
                  <p>You can customize it later in settings.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <Button type="button" variant="ghost" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" className="rounded-xl">
                Create Colony
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
