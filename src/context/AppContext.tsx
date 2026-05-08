import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';
import { authApi } from '../lib/api';
import { MOCK_COMMUNITIES } from '../data/mock';
import { User, Community, Notification } from '../types';
import toast from 'react-hot-toast';
import { Avatar } from '../components/ui/Avatar';

interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  communities: Community[];
  addCommunity: (c: Community) => void;
  socket: Socket | null;
  notifications: Notification[];
  unreadCount: number;
  addNotification: (n: Notification) => void;
  markAllRead: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [communities, setCommunities] = useState<Community[]>(MOCK_COMMUNITIES);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);

  // ── Restore session from localStorage on mount ──
  useEffect(() => {
    const token = localStorage.getItem('hive_token');
    if (token) {
      authApi.me()
        .then(({ user: apiUser }) => {
          const mapped = mapApiUser(apiUser);
          setUser(mapped);
          connectSocket(mapped.id);
        })
        .catch(() => {
          localStorage.removeItem('hive_token');
        })
        .finally(() => setIsHydrated(true));
    } else {
      setIsHydrated(true);
    }
  }, []);

  // ── Socket connection ──
  function connectSocket(userId: string) {
    const s = io(API_URL, { transports: ['websocket'], autoConnect: true });

    s.on('connect', () => {
      s.emit('join', { userId });
    });

    s.on('notification:new', (notif: any) => {
      const n = mapApiNotification(notif);
      setNotifications((prev) => [n, ...prev]);
      setUnreadCount((c) => c + 1);

      // Show a toast
      toast.custom((t) => (
        <div
          className={`max-w-sm w-full bg-[#111] shadow-xl border border-white/10 rounded-2xl p-4 flex items-start gap-3 ${t.visible ? 'animate-enter' : 'animate-leave'}`}
        >
          <Avatar src={n.sourceUser.avatar} size="sm" alt={n.sourceUser.displayName} />
          <div className="flex-1">
            <p className="text-sm font-bold text-white">{n.sourceUser.displayName}</p>
            <p className="text-xs text-slate-400 mt-0.5">
              {notifMessage(n.type)}
            </p>
          </div>
          <button onClick={() => toast.dismiss(t.id)} className="text-slate-500 hover:text-white text-xs mt-0.5">✕</button>
        </div>
      ), { duration: 5000 });
    });

    setSocket(s);
    return s;
  }

  function notifMessage(type: string) {
    switch (type) {
      case 'like': return 'liked your post';
      case 'comment': return 'commented on your post';
      case 'follow': return 'started following you';
      case 'mention': return 'mentioned you';
      default: return 'interacted with you';
    }
  }

  const login = useCallback((token: string, apiUser: any) => {
    localStorage.setItem('hive_token', token);
    const mapped = mapApiUser(apiUser);
    setUser(mapped);
    connectSocket(mapped.id);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('hive_token');
    setUser(null);
    socket?.disconnect();
    setSocket(null);
    setNotifications([]);
    setUnreadCount(0);
  }, [socket]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const addCommunity = (c: Community) => setCommunities((prev) => [...prev, c]);
  const addNotification = (n: Notification) => {
    setNotifications((prev) => [n, ...prev]);
    setUnreadCount((c) => c + 1);
  };
  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);
  };

  if (!isHydrated) return null; // Prevent flash before auth is resolved

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        theme,
        toggleTheme,
        communities,
        addCommunity,
        socket,
        notifications,
        unreadCount,
        addNotification,
        markAllRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) throw new Error('useAppContext must be used within AppProvider');
  return context;
}

// ── Helpers to map API responses to frontend types ──

function mapApiUser(u: any): User {
  return {
    id: u.id || u._id,
    username: u.username,
    displayName: u.displayName,
    avatar: u.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${u.username}`,
    coverImage: u.coverImage,
    bio: u.bio || '',
    stats: {
      followers: u.stats?.followers ?? 0,
      following: u.stats?.following ?? 0,
      posts: u.stats?.posts ?? 0,
    },
    status: 'online',
  };
}

function mapApiNotification(n: any): Notification {
  return {
    id: n.id || n._id,
    type: n.type,
    sourceUser: mapApiUser(n.sourceUser),
    post: n.post ? { id: n.post.id, content: n.post.content } as any : undefined,
    createdAt: n.createdAt || new Date().toISOString(),
    isRead: n.isRead ?? false,
  };
}
