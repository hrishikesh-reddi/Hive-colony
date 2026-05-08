import React, { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, BookOpen, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Post, Poll } from '../types';
import { Avatar } from './ui/Avatar';
import { cn } from '../lib/utils';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { MOCK_COMMENTS } from '../data/mock';

interface FeedCardProps {
  post: Post;
  onClick?: () => void;
  isReply?: boolean; // For thread lines
}

export function FeedCard({ post, onClick, isReply = false }: FeedCardProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.stats.likes);
  const [isSaved, setIsSaved] = useState(post.isSaved);
  const [poll, setPoll] = useState<Poll | undefined>(post.poll);
  const [showComments, setShowComments] = useState(false);
  const [showReadingMode, setShowReadingMode] = useState(false);
  const navigate = useNavigate();

  const postComments = MOCK_COMMENTS.filter(c => c.postId === post.id);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
    if (!isSaved) {
       toast.success("Saved to 'Read Later'", {
         style: { background: '#333', color: '#fff', borderRadius: '12px' },
         icon: '🔖'
       });
    }
  };

  const handleVote = (e: React.MouseEvent, optionId: string) => {
    e.stopPropagation();
    if (poll?.userVotedId) return;

    setPoll(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        userVotedId: optionId,
        totalVotes: prev.totalVotes + 1,
        options: prev.options.map(opt => 
          opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
        )
      };
    });
    toast.success('Vote recorded!');
  };

  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      whileHover={{ scale: 0.995 }}
      whileTap={{ scale: 0.99 }}
      className={cn("bg-[#0f0f0f] border border-white/10 cursor-pointer overflow-hidden relative group rounded-2xl shadow-xl transition-all mb-4", isReply && "border-none rounded-none shadow-none mb-0 bg-transparent")}
      onClick={onClick}
    >
      <div className="p-4 sm:p-5 flex gap-4">
        {/* Left Col - Avatar line could go here, but sticking to standard top layout */}
        <div className="flex flex-col items-center">
          <Link to={`/profile/${post.author.username}`} onClick={(e) => e.stopPropagation()}>
            <Avatar src={post.author.avatar} alt={post.author.displayName} size="md" className="hidden sm:inline-flex" status={post.author.status} showStatus />
          </Link>
          {post.isThread && (
            <div className="w-0.5 h-full bg-white/10 mt-2 rounded-full hidden sm:block"></div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          {/* Community Context (Reddit style) */}
          {post.community && (
            <div className="flex items-center gap-1.5 mb-2 px-1">
              <Avatar src={post.community.avatar} alt={post.community.name} className="w-5 h-5 rounded" />
              <button 
                onClick={(e) => { e.stopPropagation(); navigate(`/h/${post.community?.name}`); }}
                className="text-xs font-bold text-slate-400 hover:text-white transition-colors"
              >
                h/{post.community.name}
              </button>
            </div>
          )}

          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2 mb-1">
              <Link to={`/profile/${post.author.username}`} onClick={(e) => e.stopPropagation()}>
                <Avatar src={post.author.avatar} alt={post.author.displayName} size="sm" className="sm:hidden" status={post.author.status} showStatus />
              </Link>
              <div className="flex items-baseline gap-1.5 flex-wrap">
                <Link to={`/profile/${post.author.username}`} className="font-bold text-white hover:text-amber-500 transition-colors flex items-center gap-1 truncate" onClick={(e) => e.stopPropagation()}>
                  {post.author.displayName}
                  <svg className="w-3.5 h-3.5 text-blue-500 fill-blue-500/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                </Link>
                <span className="text-sm text-slate-500 hidden sm:inline-block">@{post.author.username}</span>
                <span className="text-slate-600 hidden sm:inline-block">·</span>
                <time className="text-sm text-slate-500 whitespace-nowrap">
                  {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
                </time>
              </div>
            </div>
            
            <button 
              className="text-slate-500 hover:text-white p-1.5 rounded-full hover:bg-white/5 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 sm:opacity-100"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>

          {post.bounty && (
            <div className="mt-2 mb-1 inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg">
              <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402-2.599-1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span className="text-xs font-bold text-amber-500 tracking-wider uppercase">Bounty: {post.bounty} Karma</span>
            </div>
          )}

          <p className="text-slate-300 text-[15px] sm:text-base leading-relaxed tracking-wide whitespace-pre-wrap mt-1">
            {post.content}
          </p>

          {poll && (
            <div className="mt-4 space-y-2">
              {poll.options.map(option => {
                const isSelected = poll?.userVotedId === option.id;
                const hasVoted = !!poll?.userVotedId;
                const percentage = hasVoted && poll?.totalVotes 
                  ? Math.round((option.votes / poll.totalVotes) * 100) 
                  : 0;

                return (
                  <div
                    key={option.id}
                    onClick={(e) => handleVote(e, option.id)}
                    className={cn(
                      "relative overflow-hidden rounded-xl border p-3 flex items-center justify-between transition-all",
                      hasVoted ? "border-white/10 bg-[#1a1a1a]" : "border-white/20 hover:bg-white/5 cursor-pointer bg-transparent",
                      isSelected && "border-amber-500/50"
                    )}
                  >
                    <div className="relative z-10 flex items-center gap-3 w-full">
                      <span className={cn(
                        "font-medium text-sm",
                        isSelected ? "text-amber-500 font-bold" : "text-white"
                      )}>
                        {option.text}
                      </span>
                      {hasVoted && (
                        <span className="ml-auto text-xs font-bold text-slate-400">
                          {percentage}%
                        </span>
                      )}
                    </div>
                    {hasVoted && (
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className={cn(
                          "absolute top-0 left-0 bottom-0 opacity-20",
                          isSelected ? "bg-amber-500" : "bg-white"
                        )}
                      />
                    )}
                  </div>
                );
              })}
              <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-2 px-1">
                {poll.totalVotes} Votes
              </div>
            </div>
          )}

          {post.media && post.media.length > 0 && (
            <div className="mt-4 rounded-2xl overflow-hidden border border-white/5 bg-[#1a1a1a] relative group/img">
              <img 
                src={post.media[0]} 
                alt="Post attachment" 
                className="w-full h-auto max-h-[500px] object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
            </div>
          )}

          {/* Reactions Row */}
          <div className="flex gap-1.5 mt-4">
             <button className="px-2 py-1 rounded border border-white/10 bg-white/5 hover:bg-white/10 text-xs flex items-center gap-1.5 transition-colors">
               🚀 <span className="font-bold text-slate-300">12</span>
             </button>
             <button className="px-2 py-1 rounded border border-white/10 bg-[#1a1a1a] hover:bg-white/10 text-xs flex items-center gap-1.5 transition-colors">
               💯 <span className="text-slate-400">4</span>
             </button>
             <button className="px-2 py-1 rounded border-dashed border-white/20 text-slate-500 hover:text-white hover:border-white/40 text-xs flex items-center gap-1.5 transition-colors group">
               <span className="group-hover:scale-125 transition-transform">+</span>
             </button>
          </div>

          {/* Action Bar */}
          <div className="flex items-center gap-2 sm:gap-6 mt-3 pt-1 border-t border-white/5">
            <button 
              onClick={handleLike}
              className={cn(
                "flex items-center gap-1 group/btn transition-colors hover:bg-amber-500/10 p-2 sm:px-3 sm:py-2 rounded-xl",
                isLiked ? "text-amber-500" : "text-slate-500 hover:text-amber-500"
              )}
            >
              <Heart className={cn("w-5 h-5", isLiked && "fill-amber-500")} />
              <span className="text-xs font-bold">{likesCount}</span>
            </button>

            <button 
              onClick={(e) => { e.stopPropagation(); setShowComments(!showComments); }}
              className="flex items-center gap-1 text-slate-500 hover:text-white group/btn transition-colors hover:bg-white/5 p-2 sm:px-3 sm:py-2 rounded-xl"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-xs font-bold">{post.stats.comments}</span>
            </button>
            
            <button 
              onClick={(e) => { 
                e.stopPropagation(); 
                toast.success('Sent 10 Karma to ' + post.author.username, {
                  icon: '💸',
                  style: { background: '#059669', color: '#fff', borderRadius: '12px' }
                });
              }}
              className="hidden sm:flex items-center gap-1 text-slate-500 hover:text-emerald-500 group/btn transition-colors hover:bg-emerald-500/10 p-2 sm:px-3 sm:py-2 rounded-xl"
              title="Give Karma or Appreciate"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402-2.599-1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span className="text-xs font-bold">Appreciate</span>
            </button>

            <button 
              className="flex items-center gap-1 text-slate-500 hover:text-white group/btn transition-colors hover:bg-white/5 p-2 sm:px-3 sm:py-2 rounded-xl"
            >
              <Share2 className="w-5 h-5" />
            </button>

            <button 
              onClick={(e) => { e.stopPropagation(); setShowReadingMode(true); }}
              className="flex items-center gap-1 text-slate-500 hover:text-indigo-400 group/btn transition-colors hover:bg-indigo-500/10 p-2 sm:px-3 sm:py-2 rounded-xl"
              title="Reading Mode"
            >
              <BookOpen className="w-5 h-5" />
              <span className="hidden sm:inline text-xs font-bold">Read</span>
            </button>

            <button 
              onClick={handleSave}
              className={cn(
                "flex items-center gap-1 ml-auto group/btn transition-colors hover:bg-amber-500/10 p-2 sm:px-3 sm:py-2 rounded-xl",
                isSaved ? "text-amber-500" : "text-slate-500 hover:text-amber-500"
              )}
            >
              <Bookmark className={cn("w-5 h-5", isSaved && "fill-amber-500")} />
            </button>
          </div>

          {/* Comments Section */}
          <AnimatePresence>
            {showComments && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 pt-4 border-t border-white/10"
              >
                {postComments.length > 0 ? (
                  <div className="space-y-4">
                    {postComments.map((comment, i) => (
                      <div key={comment.id} className="relative">
                        <div className="flex gap-3">
                          <Link to={`/profile/${comment.author.username}`} onClick={(e) => e.stopPropagation()} className="relative">
                             <Avatar src={comment.author.avatar} alt={comment.author.displayName} size="sm" />
                             {/* Thread line mock */}
                             {i === 0 && <div className="absolute top-10 bottom-[-20px] left-1/2 w-0.5 bg-white/10 -translate-x-1/2 rounded-full"></div>}
                          </Link>
                          <div className="flex-1 min-w-0">
                             <div className="flex items-center gap-2 flex-wrap">
                               <Link to={`/profile/${comment.author.username}`} className="text-sm font-bold text-white hover:text-amber-500 transition-colors truncate" onClick={(e) => e.stopPropagation()}>
                                  {comment.author.displayName}
                               </Link>
                               <span className="text-xs text-slate-500 whitespace-nowrap">{formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}</span>
                             </div>
                             <p className="text-sm text-slate-300 mt-0.5 whitespace-pre-wrap">{comment.content}</p>
                             <div className="flex items-center gap-4 mt-1.5">
                                <button className={cn("text-[11px] flex items-center gap-1 font-bold transition-colors", comment.isLiked ? "text-amber-500" : "text-slate-500 hover:text-white")}>
                                  <Heart className={cn("w-3 h-3", comment.isLiked && "fill-amber-500")} /> {comment.likes}
                                </button>
                                <button className="text-[11px] font-bold text-slate-500 hover:text-white transition-colors">Reply</button>
                                <button className="text-[11px] font-bold text-emerald-500/80 hover:text-emerald-400 transition-colors">Award</button>
                             </div>
                          </div>
                        </div>
                        
                        {/* Nested Reply Mock */}
                        {i === 0 && (
                          <div className="pl-11 mt-3 flex gap-3 relative group/thread">
                            {/* Thread curve */}
                            <div className="absolute top-0 bottom-0 left-[-16px] w-4 border-l-2 border-b-2 border-white/10 rounded-bl-xl group-hover/thread:border-amber-500/50 transition-colors pointer-events-none mb-10"></div>
                            
                            {/* Collapse Button */}
                            <button className="absolute top-[3px] left-[-22px] w-4 h-4 bg-[#0f0f0f] border border-white/10 rounded items-center justify-center text-slate-400 hover:text-white hover:border-white/30 hidden group-hover/thread:flex z-10 transition-colors text-[10px]">
                              -
                            </button>

                            <Link to={`/profile/${comment.author.username}`} onClick={(e) => e.stopPropagation()}>
                               <Avatar src="https://api.dicebear.com/7.x/bottts/svg?seed=kunal" alt="kunal" size="xs" />
                            </Link>
                            <div className="flex-1 min-w-0">
                               <div className="flex items-center gap-2 flex-wrap">
                                 <span className="text-sm font-bold text-white flex items-center gap-1 hover:text-amber-500 transition-colors">
                                   kunal_codes
                                   <svg className="w-3 h-3 text-emerald-500 fill-emerald-500/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                                 </span>
                                 <span className="text-xs text-slate-500 whitespace-nowrap">2h ago</span>
                               </div>
                               <p className="text-sm text-slate-300 mt-0.5 whitespace-pre-wrap">Exactly my thoughts! 💯</p>
                               <div className="flex items-center gap-4 mt-1.5">
                                  <button className="text-[11px] flex items-center gap-1 font-bold text-slate-500 hover:text-white transition-colors">
                                    <Heart className="w-3 h-3" /> 2
                                  </button>
                                  <button className="text-[11px] font-bold text-slate-500 hover:text-white transition-colors">Reply</button>
                               </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500 text-center py-2">No comments yet.</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {showReadingMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => { e.stopPropagation(); setShowReadingMode(false); }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050505]/95 backdrop-blur-md overflow-y-auto"
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0f0f0f] w-full max-w-3xl min-h-[60vh] rounded-3xl border border-white/10 shadow-2xl relative flex flex-col my-auto"
            >
              <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/5 sticky top-0 bg-[#0f0f0f]/80 backdrop-blur-xl z-20 rounded-t-3xl">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-indigo-400" />
                  <span className="font-bold text-slate-200">Reading Mode</span>
                </div>
                <button 
                  onClick={() => setShowReadingMode(false)}
                  className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-10 flex-1">
                <div className="flex items-center gap-4 mb-8 pb-8 border-b border-white/5">
                  <Avatar src={post.author.avatar} alt={post.author.displayName} size="lg" />
                  <div>
                    <h2 className="text-xl font-bold text-white">{post.author.displayName}</h2>
                    <p className="text-slate-400">@{post.author.username} · {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</p>
                  </div>
                </div>

                <div className="prose prose-invert max-w-none text-slate-300 text-lg leading-relaxed whitespace-pre-wrap font-serif">
                  {post.content}
                </div>

                {post.media && post.media.length > 0 && (
                  <div className="mt-10 rounded-2xl overflow-hidden border border-white/5 bg-[#1a1a1a]">
                    <img 
                      src={post.media[0]} 
                      alt="Post attachment" 
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
