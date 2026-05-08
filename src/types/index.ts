export interface User {
  id: string;
  _id?: string; // MongoDB alias
  username: string;
  displayName: string;
  avatar: string;
  coverImage?: string;
  bio: string;
  stats: {
    following: number;
    followers: number;
    posts: number;
  };
  isFollowing?: boolean;
  status?: 'online' | 'idle' | 'dnd' | 'offline'; // Discord style status
}

export interface Community {
  id: string;
  name: string;
  displayName: string;
  description: string;
  avatar: string;
  banner?: string;
  members: number;
  isJoined?: boolean;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  options: PollOption[];
  totalVotes: number;
  userVotedId?: string;
}

export interface Post {
  id: string;
  author: User;
  community?: Community; // Reddit style
  content: string;
  media?: string[];
  poll?: Poll;
  createdAt: string;
  stats: {
    likes: number;
    comments: number;
    shares: number;
  };
  isLiked: boolean;
  isSaved: boolean;
  isThread?: boolean; // X style threaded posts
  bounty?: number; // Reward system
}

export interface Story {
  id: string;
  author: User;
  media: string;
  viewed: boolean;
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
  isLiked: boolean;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  sourceUser: User;
  post?: Post;
  createdAt: string;
  isRead: boolean;
}

export interface TrendingTopic {
  id: string;
  category: string;
  topic: string;
  postCount: string;
}
