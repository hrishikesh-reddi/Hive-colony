import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Image as ImageIcon, Smile, Hash, BarChart2, X, Loader2, Upload } from 'lucide-react';
import { FeedCard } from '../components/FeedCard';
import { StoryCarousel } from '../components/StoryCarousel';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { useAppContext } from '../context/AppContext';
import { MOCK_POSTS, generateMorePosts } from '../data/mock';
import { feedApi, postsApi, uploadApi } from '../lib/api';
import { Post, Poll } from '../types';
import toast from 'react-hot-toast';
import { Skeleton } from '../components/ui/Skeleton';
import { cn } from '../lib/utils';

const USE_REAL_API = !!import.meta.env.VITE_API_URL;

export function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const mockPage = useRef(1);

  const { ref, inView } = useInView();
  const { user } = useAppContext();
  const [newPostContent, setNewPostContent] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Poll State
  const [isPollActive, setIsPollActive] = useState(false);
  const [pollOptions, setPollOptions] = useState([{ id: '1', text: '' }, { id: '2', text: '' }]);
  const [activeFeed, setActiveFeed] = useState('Following');

  // ── Initial load ──
  useEffect(() => {
    loadFeed(true);
  }, [activeFeed]);

  const loadFeed = async (reset = false) => {
    if (reset) {
      setIsLoading(true);
      setPosts([]);
      setNextCursor(null);
      setHasMore(true);
      mockPage.current = 1;
    }

    try {
      if (USE_REAL_API) {
        const cursor = reset ? undefined : nextCursor || undefined;
        const data = activeFeed === 'Following'
          ? await feedApi.getPersonalized(cursor)
          : await feedApi.getExplore(cursor);

        const mapped = data.posts.map(mapApiPost);
        setPosts((prev) => reset ? mapped : [...prev, ...mapped]);
        setNextCursor(data.nextCursor);
        setHasMore(!!data.nextCursor);
      } else {
        // Fallback: mock data
        const page = reset ? 1 : mockPage.current;
        const morePosts = reset ? MOCK_POSTS : generateMorePosts(page);
        setPosts((prev) => reset ? morePosts : [...prev, ...morePosts]);
        mockPage.current = page + 1;
      }
    } catch (err: any) {
      toast.error('Failed to load feed', { style: { background: '#333', color: '#fff', borderRadius: '12px' } });
    } finally {
      setIsLoading(false);
      setIsFetchingMore(false);
    }
  };

  // ── Infinite scroll ──
  useEffect(() => {
    if (inView && !isFetchingMore && hasMore && !isLoading) {
      setIsFetchingMore(true);
      if (USE_REAL_API) {
        loadFeed(false);
      } else {
        const timer = setTimeout(() => {
          setPosts((prev) => [...prev, ...generateMorePosts(mockPage.current)]);
          mockPage.current += 1;
          setIsFetchingMore(false);
        }, 800);
        return () => clearTimeout(timer);
      }
    }
  }, [inView]);

  // ── Image upload ──
  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const { url } = await uploadApi.image(file);
      setUploadedImageUrl(url);
      toast.success('Image uploaded!', { style: { background: '#333', color: '#fff', borderRadius: '12px' } });
    } catch (err: any) {
      toast.error(err.message || 'Upload failed', { style: { background: '#333', color: '#fff', borderRadius: '12px' } });
    } finally {
      setIsUploading(false);
    }
  };

  const handlePostSubmit = async () => {
    const validPollOptions = pollOptions.filter(opt => opt.text.trim());
    if (!newPostContent.trim() && !uploadedImageUrl && (!isPollActive || validPollOptions.length === 0)) return;

    if (isPollActive && validPollOptions.length < 2) {
      toast.error('A poll must have at least 2 options', { style: { background: '#333', color: '#fff', borderRadius: '12px' } });
      return;
    }

    setIsPosting(true);
    try {
      if (USE_REAL_API) {
        const created = await postsApi.create({
          content: newPostContent.trim(),
          media: uploadedImageUrl ? [uploadedImageUrl] : [],
          poll: isPollActive ? {
            options: validPollOptions.map((opt, i) => ({ text: opt.text.trim() }))
          } : undefined,
        });
        setPosts(prev => [mapApiPost(created), ...prev]);
      } else {
        const newPost: Post = {
          id: `p_${Date.now()}`,
          author: user!,
          content: newPostContent.trim(),
          media: uploadedImageUrl ? [uploadedImageUrl] : undefined,
          createdAt: new Date().toISOString(),
          stats: { likes: 0, comments: 0, shares: 0 },
          isLiked: false,
          isSaved: false,
          poll: isPollActive ? {
            options: validPollOptions.map((opt, i) => ({ id: `opt_${i}`, text: opt.text.trim(), votes: 0 })),
            totalVotes: 0
          } : undefined,
        };
        setPosts(prev => [newPost, ...prev]);
      }

      toast.success('Post created!', { style: { background: '#333', color: '#fff', borderRadius: '12px' } });
      setNewPostContent('');
      setIsPollActive(false);
      setPollOptions([{ id: '1', text: '' }, { id: '2', text: '' }]);
      setUploadedImageUrl(null);
    } catch (err: any) {
      toast.error(err.message || 'Failed to post', { style: { background: '#333', color: '#fff', borderRadius: '12px' } });
    } finally {
      setIsPosting(false);
    }
  };

  const handleAddPollOption = () => {
    if (pollOptions.length >= 4) return;
    setPollOptions(prev => [...prev, { id: Date.now().toString(), text: '' }]);
  };

  const handleRemovePollOption = (id: string) => {
    if (pollOptions.length <= 2) return;
    setPollOptions(prev => prev.filter(opt => opt.id !== id));
  };

  const handlePollOptionChange = (id: string, text: string) => {
    setPollOptions(prev => prev.map(opt => opt.id === id ? { ...opt, text } : opt));
  };

  return (
    <div className="flex flex-col w-full">
      
      {/* Story Carousel */}
      <StoryCarousel />

      {/* Create Post Area */}
      <div className="bg-[#0f0f0f] border border-white/10 rounded-3xl mb-6 p-4 sm:p-5 sticky top-[4.5rem] z-10 backdrop-blur-xl shadow-2xl">
        <div className="flex gap-4">
          {user && <Avatar src={user.avatar} alt={user.displayName} size="md" className="hidden sm:inline-flex" status={user.status} showStatus />}
          <div className="flex-1">
            <textarea
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              placeholder="What's buzzing today?"
              className="w-full bg-transparent border-none focus:ring-0 resize-none text-slate-200 placeholder-slate-500 text-lg min-h-[60px]"
              rows={2}
            />

            {/* Uploaded Image Preview */}
            <AnimatePresence>
              {uploadedImageUrl && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 relative"
                >
                  <img src={uploadedImageUrl} alt="Upload preview" className="rounded-2xl max-h-64 object-cover border border-white/10" />
                  <button
                    onClick={() => setUploadedImageUrl(null)}
                    className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 text-white p-1 rounded-full transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Poll Creation UI */}
            <AnimatePresence>
              {isPollActive && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 border border-white/10 rounded-2xl p-4 bg-[#1a1a1a]"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Create Poll</h3>
                    <button onClick={() => setIsPollActive(false)} className="p-1 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {pollOptions.map((opt, index) => (
                      <div key={opt.id} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={opt.text}
                          onChange={(e) => handlePollOptionChange(opt.id, e.target.value)}
                          placeholder={`Option ${index + 1}`}
                          maxLength={30}
                          className="flex-1 bg-[#0f0f0f] border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500/50"
                        />
                        {pollOptions.length > 2 && (
                          <button onClick={() => handleRemovePollOption(opt.id)} className="p-2 text-slate-500 hover:text-red-400 transition-colors">
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  {pollOptions.length < 4 && (
                    <button onClick={handleAddPollOption} className="mt-3 flex items-center gap-1 text-sm text-amber-500 font-bold hover:text-amber-400 transition-colors px-1">
                      <Plus className="w-4 h-4" /> Add Option
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Toolbar */}
            <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-2">
              <div className="flex gap-1 text-slate-400">
                {/* Hidden file input */}
                <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageSelect} id="image-upload-input" />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="p-2 hover:bg-white/5 hover:text-amber-500 rounded-full transition-colors flex items-center gap-1.5"
                  aria-label="Add Image"
                >
                  {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
                </button>
                <button 
                  onClick={() => setIsPollActive(!isPollActive)}
                  className={`p-2 hover:bg-white/5 rounded-full transition-colors flex items-center gap-1.5 ${isPollActive ? 'text-amber-500 bg-amber-500/10' : 'hover:text-amber-500'}`}
                  aria-label="Create Poll"
                >
                  <BarChart2 className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-white/5 hover:text-amber-500 rounded-full transition-colors hidden sm:flex items-center gap-1.5">
                  <Smile className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-white/5 hover:text-amber-500 rounded-full transition-colors flex items-center gap-1.5">
                  <Hash className="w-4 h-4" />
                </button>
              </div>
              <Button 
                id="post-submit-btn"
                size="sm" 
                className="rounded-lg px-6 font-bold"
                disabled={(!newPostContent.trim() && !uploadedImageUrl && (!isPollActive || pollOptions.every(opt => !opt.text.trim()))) || isPosting}
                onClick={handlePostSubmit}
              >
                {isPosting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Post'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Feed Tabs */}
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex gap-2">
          {['Following', 'Explore'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveFeed(tab)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-bold transition-all flex items-center gap-1.5",
                activeFeed === tab ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div className="flex flex-col">
        {isLoading ? (
          <div className="p-4 space-y-6 w-full">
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
        ) : (
          posts.map((post) => (
            <FeedCard key={post.id} post={post} />
          ))
        )}
        
        {/* Infinite Scroll trigger area */}
        {hasMore && (
          <div ref={ref} className="py-8 w-full">
            <div className="p-4 space-y-6 w-full opacity-60">
              {[1, 2].map((_, i) => (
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
          </div>
        )}
      </div>
    </div>
  );
}

// Map API post response to frontend Post type
function mapApiPost(p: any): Post {
  return {
    id: p.id || p._id,
    author: {
      id: p.author?.id || p.author?._id,
      username: p.author?.username,
      displayName: p.author?.displayName,
      avatar: p.author?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.author?.username}`,
      bio: '',
      stats: { followers: 0, following: 0, posts: 0 },
    },
    content: p.content,
    media: p.media,
    poll: p.poll,
    createdAt: p.createdAt,
    stats: p.stats || { likes: p.likes?.length || 0, comments: p.comments?.length || 0, shares: 0 },
    isLiked: p.isLiked ?? false,
    isSaved: p.isSaved ?? false,
  };
}
