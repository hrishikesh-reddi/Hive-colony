import React, { useState, useEffect, useRef } from 'react';
import { MOCK_SUGGESTIONS, currentUser } from '../data/mock';
import { Avatar } from '../components/ui/Avatar';
import { Search, Phone, Video, Info, Mic, Image as ImageIcon, Smile, Paperclip, MoreVertical, CheckCheck, Send, Users, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_CONVERSATIONS = [
  ...MOCK_SUGGESTIONS.map((u, i) => ({
    id: `conv_${i}`,
    user: u,
    lastMessage: i % 2 === 0 ? "Hey, are we still on for the meeting?" : "Just sent you the figma link.",
    timestamp: i === 0 ? "Just now" : i === 1 ? "12m" : "2h",
    unread: i === 0 ? 2 : 0,
    isTyping: i === 1,
    isGroup: false,
  })),
  {
    id: 'grp_1',
    user: { ...currentUser, displayName: 'Design Team', avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=design' },
    lastMessage: "Let's review the mockups.",
    timestamp: "1d",
    unread: 0,
    isTyping: false,
    isGroup: true,
  }
];

export function Messages() {
  const [activeConv, setActiveConv] = useState(MOCK_CONVERSATIONS[0]);
  const [msgInput, setMsgInput] = useState('');
  const [showCallUI, setShowCallUI] = useState<false | 'audio' | 'video'>(false);
  const [chatHistory, setChatHistory] = useState<any[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setChatHistory([
      { id: '1', text: "Did you check out the new design system files?", isMe: false, time: "10:42 AM" },
      { id: '2', text: activeConv.lastMessage, isMe: false, time: activeConv.timestamp }
    ]);
  }, [activeConv.id]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [chatHistory]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgInput.trim()) return;
    setChatHistory(prev => [...prev, { id: Date.now().toString(), text: msgInput.trim(), isMe: true, time: "Just now" }]);
    setMsgInput('');
  };

  return (
    <div className="w-full h-[calc(100vh-2rem)] flex border border-white/5 rounded-2xl overflow-hidden bg-[#0a0a0a] m-2">
      
      {/* Left Sidebar - Inbox */}
      <div className="w-80 border-r border-white/5 flex flex-col bg-[#050505]">
        <div className="p-4 border-b border-white/5">
          <h2 className="text-xl font-bold text-white mb-4">Messages</h2>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search DMs" 
              className="w-full bg-[#111] border border-white/10 rounded-full py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-amber-500/50 transition-colors"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto hide-scrollbar">
          {MOCK_CONVERSATIONS.map((conv) => (
            <div 
              key={conv.id}
              onClick={() => setActiveConv(conv)}
              className={`p-4 flex gap-3 cursor-pointer transition-colors ${activeConv.id === conv.id ? 'bg-white/10' : 'hover:bg-white/5'}`}
            >
              <div className="relative">
                <Avatar src={conv.user.avatar} alt={conv.user.displayName} size="md" />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-[#050505]"></div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className={`text-sm truncate ${conv.unread > 0 ? 'font-bold text-white' : 'font-medium text-slate-200'}`}>
                    {conv.user.displayName}
                  </h3>
                  <span className={`text-[10px] ${conv.unread > 0 ? 'text-amber-500 font-bold' : 'text-slate-500'}`}>
                    {conv.timestamp}
                  </span>
                </div>
                {conv.isTyping ? (
                  <div className="text-xs text-amber-500 italic font-medium">typing...</div>
                ) : (
                  <div className="flex items-center gap-1">
                    {conv.unread === 0 && <CheckCheck className="w-3.5 h-3.5 text-blue-400 shrink-0" />}
                    <p className={`text-xs truncate ${conv.unread > 0 ? 'text-slate-300 font-medium' : 'text-slate-500'}`}>
                      {conv.lastMessage}
                    </p>
                  </div>
                )}
              </div>
              {conv.unread > 0 && (
                <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center text-[10px] font-bold text-[#050505] shrink-0 mt-1">
                  {conv.unread}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right Column - Chat Area */}
      <div className="flex-1 flex flex-col relative h-full">
        {/* Call UI Overlay */}
        <AnimatePresence>
          {showCallUI && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-2 z-50 bg-[#111] rounded-xl border border-white/10 shadow-2xl overflow-hidden flex flex-col"
            >
               <div className="flex-1 relative flex items-center justify-center bg-black">
                 {showCallUI === 'video' && (
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=60" className="absolute inset-0 w-full h-full object-cover opacity-60" alt="Video feed mock" />
                 )}
                 <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                   <span className="text-xs font-bold text-white">04:23</span>
                 </div>
                 
                 {showCallUI === 'audio' && (
                    <div className="flex flex-col items-center z-10">
                      <Avatar src={activeConv.user.avatar} size="lg" className="w-32 h-32 ring-4 ring-amber-500/50 shadow-2xl shadow-amber-500/20" />
                      <h2 className="text-2xl font-bold text-white mt-6">{activeConv.user.displayName}</h2>
                      <p className="text-amber-500">Audio Call</p>
                    </div>
                 )}

                 {/* Me overlay PiP */}
                 <div className="absolute bottom-4 right-4 w-40 h-56 bg-[#222] rounded-xl border-2 border-white/20 overflow-hidden shadow-lg">
                   {showCallUI === 'video' ? (
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=60" className="w-full h-full object-cover" alt="Self feed mock" />
                   ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#1a1a1a]">
                        <Avatar src={currentUser.avatar} size="md" />
                      </div>
                   )}
                 </div>
               </div>
               
               {/* Call Controls */}
               <div className="h-24 bg-[#0a0a0a] flex items-center justify-center gap-4">
                 <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white">
                   <Mic className="w-5 h-5" />
                 </button>
                 <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white">
                   <Video className="w-5 h-5" />
                 </button>
                 <button className="px-4 py-1.5 rounded-full bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 text-sm font-bold flex items-center gap-2 transition-colors border border-indigo-500/30">
                   <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                   Share Screen
                 </button>
                 <button className="w-12 h-12 rounded-full bg-rose-500 hover:bg-rose-600 flex items-center justify-center transition-colors text-white" onClick={() => setShowCallUI(false)}>
                   <Phone className="w-5 h-5 rotate-135 transform" />
                 </button>
                 {/* Noise Cancellation toggle */}
                 <button className="ml-4 w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors" title="AI Noise Cancellation Active">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.653L5.586 15z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" /></svg>
                 </button>
               </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-[#0a0a0a]">
          <div className="flex items-center gap-3">
             {activeConv.isGroup ? (
               <div className="flex -space-x-2">
                 <Avatar src="https://api.dicebear.com/7.x/identicon/svg?seed=alex" size="sm" className="ring-2 ring-[#0a0a0a]" />
                 <Avatar src="https://api.dicebear.com/7.x/identicon/svg?seed=sam" size="sm" className="ring-2 ring-[#0a0a0a]" />
               </div>
             ) : (
               <Avatar src={activeConv.user.avatar} size="sm" />
             )}
             <div>
               <h2 className="font-bold text-white text-sm">{activeConv.user.displayName}</h2>
               {activeConv.isGroup ? (
                 <span className="text-[10px] text-slate-500 font-bold">4 Members</span>
               ) : (
                 <span className="text-[10px] text-emerald-500 font-bold">Online</span>
               )}
             </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setShowCallUI('audio')} className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors">
              <Phone className="w-5 h-5" />
            </button>
            <button onClick={() => setShowCallUI('video')} className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors">
              <Video className="w-5 h-5" />
            </button>
             <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors">
              <Info className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 relative scroll-smooth">
          <div className="flex flex-col items-center justify-center py-8">
             <Avatar src={activeConv.user.avatar} size="lg" className="mb-4" />
             <h3 className="text-xl font-bold text-white mb-1">{activeConv.user.displayName}</h3>
             <p className="text-sm text-slate-500 mb-4">{activeConv.isGroup ? 'You created this group.' : 'You\'re connected on Hermes.'}</p>
          </div>

          {chatHistory.map((msg) => (
            msg.isMe ? (
              <div key={msg.id} className="flex gap-3 flex-row-reverse group mt-2">
                 <div className="max-w-[70%] flex flex-col items-end">
                   <div className="flex items-baseline gap-2 mb-1 flex-row-reverse">
                     <span className="text-[10px] text-slate-500 flex items-center gap-1">{msg.time}</span>
                   </div>
                   <div className="bg-amber-500 p-3 rounded-2xl rounded-tr-sm text-black font-medium text-sm transition-colors relative group-hover:pr-10">
                     {msg.text}
                     <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-1 hover:bg-black/10 rounded-full"><MoreVertical className="w-4 h-4 text-black/50" /></button>
                     </div>
                   </div>
                 </div>
              </div>
            ) : (
              <div key={msg.id} className="flex gap-3 mt-2">
                 <Avatar src={activeConv.user.avatar} size="sm" className="mt-1" />
                 <div className="max-w-[70%]">
                   <div className="flex items-baseline gap-2 mb-1">
                     <span className="font-bold text-sm text-white">{activeConv.user.displayName}</span>
                     <span className="text-[10px] text-slate-500">{msg.time}</span>
                   </div>
                   <div className="bg-[#1a1a1a] p-3 rounded-2xl rounded-tl-sm text-slate-200 text-sm">
                     {msg.text}
                   </div>
                 </div>
              </div>
            )
          ))}
          
          {activeConv.isTyping && (
             <div className="flex gap-3 items-center text-slate-500 text-xs italic">
               <Avatar src={activeConv.user.avatar} size="xs" />
               typing...
             </div>
          )}
        </div>

        <div className="p-4 bg-[#0a0a0a] border-t border-white/5">
           <form onSubmit={handleSend} className="bg-[#1a1a1a] rounded-2xl border border-white/10 px-4 py-2 flex items-center gap-3 focus-within:border-amber-500/50 focus-within:ring-1 focus-within:ring-amber-500/50 transition-all">
             <button type="button" className="p-1.5 text-slate-400 hover:text-amber-500 transition-colors">
               <Paperclip className="w-5 h-5" />
             </button>
             <button type="button" className="p-1.5 text-slate-400 hover:text-amber-500 transition-colors">
               <ImageIcon className="w-5 h-5" />
             </button>
             <input 
               type="text" 
               placeholder={`Message ${activeConv.user.displayName}...`}
               value={msgInput}
               onChange={(e) => setMsgInput(e.target.value)}
               className="flex-1 bg-transparent border-none focus:outline-none text-white text-sm"
             />
             <button type="button" className="p-1.5 text-slate-400 hover:text-amber-500 transition-colors">
               <Smile className="w-5 h-5" />
             </button>
             {msgInput ? (
               <button type="submit" className="p-1.5 text-amber-500 hover:text-amber-400 transition-colors">
                 <Send className="w-5 h-5" />
               </button>
             ) : (
               <button type="button" className="p-1.5 text-slate-400 hover:text-amber-500 transition-colors bg-white/5 rounded-full">
                 <Mic className="w-5 h-5" />
               </button>
             )}
           </form>
        </div>
      </div>

    </div>
  );
}
