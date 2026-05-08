import { User, Post, TrendingTopic, Notification, Comment, Community, Story } from '../types';

// Anonymous avatars using DiceBear bottts (robot-like avatars, perfect for default/anonymous style)
const getAvatar = (seed: string) => `https://api.dicebear.com/7.x/bottts/svg?seed=${seed}&backgroundColor=fbbf24`;

export const currentUser: User = {
  id: 'u1',
  username: 'kartik_dev',
  displayName: 'Kartik',
  avatar: getAvatar('kartik'),
  coverImage: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  bio: 'Frontend Engineer | React Enthusiast | Building the future of social media.',
  stats: {
    following: 142,
    followers: 8900,
    posts: 42
  },
  status: 'online'
};

const users: Record<string, User> = {
  u2: {
    id: 'u2',
    username: 'ananya_designs',
    displayName: 'Ananya Singh',
    avatar: getAvatar('ananya'),
    bio: 'Open source contributor & UI designer. 🎨💻',
    stats: { following: 400, followers: 1200, posts: 156 },
    isFollowing: true,
    status: 'idle'
  },
  u3: {
    id: 'u3',
    username: 'space_aditi',
    displayName: 'Dr. Aditi Verma',
    avatar: getAvatar('aditi'),
    bio: 'Astrophysicist. I look at stars and write Python. 🌌',
    stats: { following: 12, followers: 45000, posts: 89 },
    isFollowing: false,
    status: 'offline'
  },
  u4: {
    id: 'u4',
    username: 'desi_memes',
    displayName: 'Desi Central',
    avatar: getAvatar('desi'),
    bio: 'Your daily dose of internet culture.',
    stats: { following: 1, followers: 200000, posts: 4005 },
    isFollowing: true,
    status: 'dnd'
  },
  u5: {
    id: 'u5',
    username: 'aryan_builds',
    displayName: 'Aryan',
    avatar: getAvatar('aryan'),
    bio: 'Top 1% Poster. Building things with tech.',
    stats: { following: 42, followers: 1240, posts: 56 },
    isFollowing: true,
    status: 'online'
  },
  u6: {
    id: 'u6',
    username: 'rohit_chill',
    displayName: 'Rohit',
    avatar: getAvatar('rohit'),
    bio: 'Just hanging out.',
    stats: { following: 5, followers: 12, posts: 34 },
    isFollowing: false,
    status: 'idle'
  },
  u7: {
    id: 'u7',
    username: 'techie_priya',
    displayName: 'Priya',
    avatar: getAvatar('priya'),
    bio: 'Criticizing tech features one by one.',
    stats: { following: 11, followers: 34, posts: 112 },
    isFollowing: false,
    status: 'offline'
  },
  u8: {
    id: 'u8',
    username: 'kavya_devops',
    displayName: 'Kavya',
    avatar: getAvatar('kavya'),
    bio: 'DevOps & Debugging 🐛',
    stats: { following: 89, followers: 560, posts: 21 },
    isFollowing: true,
    status: 'online'
  },
  u9: {
    id: 'u9',
    username: 'rahul_story',
    displayName: 'Rahul',
    avatar: getAvatar('rahul'),
    bio: 'Story of my life with code.',
    stats: { following: 23, followers: 156, posts: 89 },
    isFollowing: false,
    status: 'online'
  }
};

export const MOCK_COMMUNITIES: Community[] = [
  {
    id: 'c1',
    name: 'DesignSystems',
    displayName: 'Design Systems & UI',
    description: 'A place to discuss design systems, tokens, components, and UI engineering.',
    avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=DesignSystems&backgroundColor=6366f1',
    banner: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    members: 124500,
    isJoined: true
  },
  {
    id: 'c2',
    name: 'ReactDevs',
    displayName: 'React Developers',
    description: 'Everything about React, Next.js, and the frontend ecosystem.',
    avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=ReactDevs&backgroundColor=10b981',
    members: 540000,
    isJoined: true
  },
  {
    id: 'c3',
    name: 'hermesagent',
    displayName: 'Hermes Agent',
    description: 'The unofficial community for Hermes Agent - the open-source AI assistant by Nous Research! Built to help you get stuff done. ✨',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=hermes&backgroundColor=ef4444',
    banner: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    members: 54000,
    isJoined: true
  },
  {
    id: 'c4',
    name: 'mumbaidiaries',
    displayName: 'Mumbai Diaries',
    description: 'A community for everything related to Mumbai! Food, trains, traffic, and monsoon stories.',
    avatar: 'https://images.unsplash.com/photo-1522253386623-6ec7e997237e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    banner: 'https://images.unsplash.com/photo-1566415259974-9b2fdfca407b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    members: 145000,
    isJoined: false
  },
  {
    id: 'c5',
    name: 'indiedev',
    displayName: 'Indie Devs India',
    description: 'A place for Indian game developers and indie creators to share their work, find teams, and grow.',
    avatar: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    members: 22000,
    isJoined: true
  }
];

export const MOCK_STORIES: Story[] = [
  { id: 's1', author: users.u2, media: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', viewed: false, createdAt: new Date().toISOString() },
  { id: 's2', author: users.u3, media: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', viewed: false, createdAt: new Date().toISOString() },
  { id: 's3', author: users.u4, media: 'https://images.unsplash.com/photo-1516382799247-87df95d790b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80', viewed: true, createdAt: new Date().toISOString() },
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p11',
    author: users.u5,
    community: MOCK_COMMUNITIES[4], // indiedev
    content: 'Just launched my first indie game on Steam! It took 2 years of late nights and weekends. Here is a small preview of the gameplay. Let me know what you think!',
    media: ['https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    stats: { likes: 304, comments: 45, shares: 12 },
    isLiked: true,
    isSaved: false,
    bounty: 500,
  },
  {
    id: 'p12',
    author: users.u4,
    community: MOCK_COMMUNITIES[3], // mumbaidiaries
    content: 'Vada Pav from outside Mithibai is still unmatched. Prove me wrong.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    stats: { likes: 1205, comments: 340, shares: 89 },
    isLiked: true,
    isSaved: true,
  },
  {
    id: 'p1',
    author: users.u2,
    community: MOCK_COMMUNITIES[0],
    content: 'Just finished redesigning my whole portfolio using Tailwind CSS and Framer Motion. The glassmorphism effects are absolutely flawless! ✨ What do you guys think?',
    media: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 mins ago
    stats: { likes: 342, comments: 28, shares: 12 },
    isLiked: false,
    isSaved: true,
  },
  {
    id: 'p2',
    author: users.u3,
    content: 'The James Webb Space Telescope just captured this incredible view of the Pillars of Creation. The level of detail in the mid-infrared instrument (MIRI) is mind-blowing. We are so tiny in this universe. 🚀🔭',
    media: ['https://images.unsplash.com/photo-1462331940025-496dfbfc7564?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    stats: { likes: 12500, comments: 453, shares: 2100 },
    isLiked: true,
    isSaved: false,
    isThread: true,
  },
  {
    id: 'p3',
    author: currentUser,
    community: MOCK_COMMUNITIES[1],
    content: 'Working on a new social media platform called Hive. Trying to combine the best parts of Reddit, Twitter, and Discord. Stack: React 18, Tailwind_v4, Vite. 🐝',
    poll: {
      options: [
        { id: 'opt1', text: 'React + Node + Express', votes: 45 },
        { id: 'opt2', text: 'Next.js App Router', votes: 120 },
        { id: 'opt3', text: 'SvelteKit', votes: 30 },
      ],
      totalVotes: 195,
      userVotedId: 'opt2'
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
    stats: { likes: 89, comments: 12, shares: 2 },
    isLiked: false,
    isSaved: false,
  },
  {
    id: 'p4',
    author: users.u4,
    content: 'When the senior dev asks to review your code and you haven\'t committed in 4 days.',
    media: ['https://images.unsplash.com/photo-1516382799247-87df95d790b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    stats: { likes: 4500, comments: 890, shares: 1200 },
    isLiked: true,
    isSaved: true,
  },
  {
    id: 'p5',
    author: users.u2,
    community: MOCK_COMMUNITIES[0],
    content: 'Which design trend do you think will dominate in 2027? I am seeing a lot of brutalism coming back, but glassmorphism is still lingering in some enterprise apps. What do we think?',
    poll: {
      options: [
        { id: 't1', text: 'Bento Grids', votes: 850 },
        { id: 't2', text: 'Neoclassical Brutalism', votes: 420 },
        { id: 't3', text: 'Glassmorphism', votes: 1250 },
        { id: 't4', text: 'Skeuomorphism Returns', votes: 156 },
      ],
      totalVotes: 2676,
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
    stats: { likes: 1420, comments: 345, shares: 89 },
    isLiked: true,
    isSaved: true,
  },
  {
    id: 'p6',
    author: users.u5,
    community: MOCK_COMMUNITIES[2],
    content: 'WHAT IS THE NEW KANBAN FEATURE BUILT INTO HERMES? (IT\'S GAME CHANGING)',
    media: ['https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 17).toISOString(), // 17 hours ago
    stats: { likes: 528, comments: 36, shares: 14 },
    isLiked: true,
    isSaved: true,
    isThread: true,
  },
  {
    id: 'p7',
    author: users.u6,
    community: MOCK_COMMUNITIES[2],
    content: 'What have you done with Hermes Agent this week? 5-1-26\n\nI created a simple CLI tool, curious what everyone else is up to. Should we stick to tools or start building full products?',
    poll: {
      options: [
        { id: 'h1', text: 'Built a CLI/Internal Tool', votes: 450 },
        { id: 'h2', text: 'Shipped a full product', votes: 120 },
        { id: 'h3', text: 'Just testing things out', votes: 890 },
        { id: 'h4', text: 'Waiting for updates 😭', votes: 2341 },
      ],
      totalVotes: 3801,
      userVotedId: 'h3'
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), // 3 days ago
    stats: { likes: 129, comments: 28, shares: 4 },
    isLiked: false,
    isSaved: false,
  },
  {
    id: 'p8',
    author: users.u6,
    community: MOCK_COMMUNITIES[2],
    content: 'Hermes agent not fun these days. Anyone else feel like the newer updates broke some of the custom prompts? I used to rely on it for my daily workflow.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString(), // 6 days ago
    stats: { likes: 64, comments: 66, shares: 12 },
    isLiked: false,
    isSaved: false,
    isThread: true,
  },
  {
    id: 'p9',
    author: users.u7,
    community: MOCK_COMMUNITIES[2],
    content: 'How to efficiently use Hermes? I am new here and struggling to set up my local LLMs to work correctly. What parameters are you guys using?',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 18).toISOString(), // 18 days ago
    stats: { likes: 29, comments: 30, shares: 5 },
    isLiked: true,
    isSaved: true,
  },
  {
    id: 'p10',
    author: users.u8,
    community: MOCK_COMMUNITIES[2],
    content: 'Character Concept: Hermes (by me). Wanted to share my vision of what Hermes would look like as an actual physical entity!',
    media: ['https://images.unsplash.com/photo-1618331835717-801e976710b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 40).toISOString(),
    stats: { likes: 528, comments: 36, shares: 89 },
    isLiked: true,
    isSaved: true,
  }
];

export const MOCK_TRENDING: TrendingTopic[] = [
  { id: 't1', category: 'Technology', topic: '#React19', postCount: '124.5K' },
  { id: 't2', category: 'Space', topic: 'JWST Images', postCount: '89.2K' },
  { id: 't3', category: 'Design', topic: 'Glassmorphism', postCount: '45.1K' },
  { id: 't4', category: 'Gaming', topic: 'GTA VI Trailer', postCount: '2.1M' },
  { id: 't5', category: 'Programming', topic: '#WebDev', postCount: '512K' },
];

export const MOCK_SUGGESTIONS = [users.u2, users.u3, users.u4];

export const MOCK_COMMENTS: Comment[] = [
  {
    id: 'c1',
    postId: 'p1',
    author: currentUser,
    content: 'Looks amazing! Did you use standard tailwind utilities or write custom classes?',
    createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    likes: 12,
    isLiked: true,
  },
  {
    id: 'c2',
    postId: 'p1',
    author: users.u3,
    content: 'This is super clean. The rounded corners work perfectly with the layout.',
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    likes: 4,
    isLiked: false,
  },
  {
    id: 'c3',
    postId: 'p6',
    author: users.u5,
    content: 'I\'m learning this the hard way: don\'t try to change Hermes too much, because the next \'Hermes update\' will probably give you the feature you were trying so hard to build 😂',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 16).toISOString(),
    likes: 15,
    isLiked: true,
  },
  {
    id: 'c4',
    postId: 'p6',
    author: users.u6,
    content: 'Yeah it\'s crazy how fast they release new features.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 15).toISOString(),
    likes: 3,
    isLiked: false,
  },
  {
    id: 'c5',
    postId: 'p6',
    author: users.u7,
    content: 'The newer features are more PR stunt than anything imo. The worse is the hermes workspace guy he went crazy and shipped a game and crypto currency lol',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 14).toISOString(),
    likes: 2,
    isLiked: false,
  },
  {
    id: 'c6',
    postId: 'p6',
    author: users.u8,
    content: 'new features and more bugs... the code quality is not really great and updates breaking everything',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
    likes: 0,
    isLiked: false,
  },
  {
    id: 'c7',
    postId: 'p6',
    author: users.u9,
    content: 'This is story of my life with AI lol always building something that has a much better option after weeks of work \n\n I\'m glad to get better code every time, but I should learn not to try and do everything myself just bc I don\'t have it immediately, but I have no intuition about what is and isn\'t coming',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    likes: 1,
    isLiked: true,
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'like',
    sourceUser: users.u2,
    post: MOCK_POSTS[2],
    createdAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    isRead: false,
  },
  {
    id: 'n2',
    type: 'mention',
    sourceUser: users.u5,
    post: MOCK_POSTS[1],
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    isRead: false,
  },
  {
    id: 'n3',
    type: 'follow',
    sourceUser: users.u3,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    isRead: false,
  },
  {
    id: 'n4',
    type: 'comment',
    sourceUser: users.u4,
    post: MOCK_POSTS[2],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 29).toISOString(),
    isRead: true,
  },
  {
    id: 'n5',
    type: 'mention',
    sourceUser: users.u7,
    post: MOCK_POSTS[3],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    isRead: true,
  }
];

// Helper to generate more posts for infinite scroll
export const generateMorePosts = (page: number): Post[] => {
  return MOCK_POSTS.map((post) => ({
    ...post,
    id: `${post.id}-page${page}`,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * page).toISOString(),
    stats: {
      likes: Math.floor(Math.random() * 5000),
      comments: Math.floor(Math.random() * 500),
      shares: Math.floor(Math.random() * 100),
    }
  }));
};
