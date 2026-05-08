/**
 * API client for Hive backend
 * Automatically attaches JWT from localStorage and handles errors.
 */

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

function getToken(): string | null {
  return localStorage.getItem('hive_token');
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(body.error || `HTTP ${res.status}`);
  }

  return res.json();
}

// ─── Auth ────────────────────────────────────────────────────────────────────
export const authApi = {
  register: (data: { username: string; email: string; password: string; displayName: string }) =>
    request<{ token: string; user: any }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  login: (data: { email: string; password: string }) =>
    request<{ token: string; user: any }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  me: () => request<{ user: any }>('/api/auth/me'),
};

// ─── Feed ─────────────────────────────────────────────────────────────────────
export const feedApi = {
  getPersonalized: (cursor?: string) =>
    request<{ posts: any[]; nextCursor: string | null }>(
      `/api/feed${cursor ? `?cursor=${cursor}` : ''}`
    ),

  getExplore: (cursor?: string) =>
    request<{ posts: any[]; nextCursor: string | null }>(
      `/api/feed/explore${cursor ? `?cursor=${cursor}` : ''}`
    ),
};

// ─── Posts ────────────────────────────────────────────────────────────────────
export const postsApi = {
  create: (data: { content: string; media?: string[]; poll?: any; community?: string }) =>
    request<any>('/api/posts', { method: 'POST', body: JSON.stringify(data) }),

  delete: (id: string) =>
    request<{ message: string }>(`/api/posts/${id}`, { method: 'DELETE' }),

  like: (id: string) =>
    request<{ isLiked: boolean; likeCount: number }>(`/api/posts/${id}/like`, { method: 'POST' }),

  comment: (id: string, content: string) =>
    request<any>(`/api/posts/${id}/comment`, {
      method: 'POST',
      body: JSON.stringify({ content }),
    }),

  getComments: (id: string) =>
    request<{ comments: any[] }>(`/api/posts/${id}/comments`),
};

// ─── Users ────────────────────────────────────────────────────────────────────
export const usersApi = {
  getProfile: (username: string) =>
    request<{ user: any; posts: any[] }>(`/api/users/${username}/profile`),

  follow: (userId: string) =>
    request<{ isFollowing: boolean; followersCount: number }>(`/api/users/${userId}/follow`, {
      method: 'POST',
    }),

  unfollow: (userId: string) =>
    request<{ isFollowing: boolean; followersCount: number }>(`/api/users/${userId}/follow`, {
      method: 'DELETE',
    }),
};

// ─── Upload ───────────────────────────────────────────────────────────────────
export const uploadApi = {
  image: async (file: File): Promise<{ url: string; publicId: string }> => {
    const token = getToken();
    const form = new FormData();
    form.append('image', file);

    const res = await fetch(`${BASE_URL}/api/upload`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: form,
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({ error: res.statusText }));
      throw new Error(body.error || 'Upload failed');
    }
    return res.json();
  },
};

// ─── Notifications ────────────────────────────────────────────────────────────
export const notificationsApi = {
  getAll: () => request<{ notifications: any[]; unreadCount: number }>('/api/notifications'),

  markRead: (id: string) =>
    request<{ message: string }>(`/api/notifications/${id}/read`, { method: 'PATCH' }),

  markAllRead: () =>
    request<{ message: string }>('/api/notifications/read-all', { method: 'PATCH' }),
};
